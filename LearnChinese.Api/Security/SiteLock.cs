using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.DataProtection;

namespace LearnChinese.Api.Security
{
    /// <summary>
    /// Puts the whole site behind one password when it is online. Set it with the SitePassword setting.
    /// Runs unlocked on your own PC. On Azure a missing password blocks everyone, so the site is never open by accident.
    /// </summary>
    public static class SiteLock
    {
        private const string LoginPath = "/login";

        // Azure App Service sets WEBSITE_SITE_NAME.
        private static bool IsLocked(IConfiguration config) =>
            !string.IsNullOrEmpty(config["SitePassword"]) || !string.IsNullOrEmpty(config["WEBSITE_SITE_NAME"]);

        public static void AddSiteLock(this IServiceCollection services, IConfiguration config, string dataDir)
        {
            if (!IsLocked(config)) return;

            // Saved with your words, so a restart doesn't sign you out.
            services.AddDataProtection()
                .SetApplicationName("LearnChinese")
                .PersistKeysToFileSystem(new DirectoryInfo(Path.Combine(dataDir, "keys")));

            services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme).AddCookie(o =>
            {
                o.Cookie.Name = "learn-chinese";
                o.Cookie.HttpOnly = true;
                o.Cookie.SecurePolicy = CookieSecurePolicy.Always;
                o.Cookie.SameSite = SameSiteMode.Lax;
                o.ExpireTimeSpan = TimeSpan.FromDays(90);
                o.SlidingExpiration = true;
            });
        }

        public static void UseSiteLock(this WebApplication app)
        {
            if (!IsLocked(app.Configuration)) return;

            var password = app.Configuration["SitePassword"];
            // One limit for everyone: slows down guessing, and only affects signing in.
            var attempts = new FixedWindowRateLimiter(new FixedWindowRateLimiterOptions
            {
                PermitLimit = 10,
                Window = TimeSpan.FromMinutes(1),
            });

            app.UseAuthentication();
            app.Use(async (context, next) =>
            {
                context.Response.Headers["X-Robots-Tag"] = "noindex";

                if (string.IsNullOrEmpty(password))
                {
                    await Page(context, StatusCodes.Status503ServiceUnavailable, "<p>This site is locked until its password has been set.</p>");
                }
                else if (context.Request.Path == LoginPath)
                {
                    await Login(context, password, attempts);
                }
                else if (context.User.Identity?.IsAuthenticated == true)
                {
                    await next();
                }
                else if (context.Request.Path.StartsWithSegments("/api"))
                {
                    context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                }
                else
                {
                    context.Response.Redirect(LoginPath);
                }
            });
        }

        private static async Task Login(HttpContext context, string password, RateLimiter attempts)
        {
            if (!HttpMethods.IsPost(context.Request.Method))
            {
                await Page(context, StatusCodes.Status200OK, Form(""));
                return;
            }

            using var lease = attempts.AttemptAcquire();
            if (!lease.IsAcquired)
            {
                await Page(context, StatusCodes.Status429TooManyRequests, Form("Too many tries. Wait a minute and try again."));
                return;
            }

            var given = context.Request.HasFormContentType ? (await context.Request.ReadFormAsync())["password"].ToString() : "";
            if (!CryptographicOperations.FixedTimeEquals(Hash(given), Hash(password)))
            {
                await Page(context, StatusCodes.Status401Unauthorized, Form("That password isn't right."));
                return;
            }

            var user = new ClaimsPrincipal(new ClaimsIdentity(CookieAuthenticationDefaults.AuthenticationScheme));
            await context.SignInAsync(user, new AuthenticationProperties { IsPersistent = true });
            context.Response.Redirect("/");
        }

        private static byte[] Hash(string text) => SHA256.HashData(Encoding.UTF8.GetBytes(text));

        private static string Form(string message) => $"""
            <form method="post" action="{LoginPath}">
              <label for="password">Password</label>
              <input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
              <button>Open</button>
              <p role="alert">{message}</p>
            </form>
            """;

        private static Task Page(HttpContext context, int status, string body)
        {
            context.Response.StatusCode = status;
            context.Response.ContentType = "text/html; charset=utf-8";
            context.Response.Headers.CacheControl = "no-store";
            return context.Response.WriteAsync($$"""
                <!doctype html>
                <html lang="en">
                <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>Learn Chinese</title>
                <style>
                  body { font: 18px system-ui, sans-serif; background: #111816; color: #eef3f1; display: grid; place-items: center; min-height: 90vh; margin: 0; padding: 16px; }
                  form { display: grid; gap: 12px; }
                  input, button { font: inherit; padding: 12px; border-radius: 10px; border: 1px solid #5cc49a; }
                  button { background: #5cc49a; color: #111816; font-weight: 600; }
                </style>
                </head>
                <body><main><h1>中文 Learn Chinese</h1>{{body}}</main></body>
                </html>
                """);
        }
    }
}
