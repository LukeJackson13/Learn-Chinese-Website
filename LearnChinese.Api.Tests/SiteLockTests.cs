using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace LearnChinese.Api.Tests
{
    public class SiteLockTests : IDisposable
    {
        private readonly string _dataDir = Path.Combine(Path.GetTempPath(), "LearnChineseTests", Guid.NewGuid().ToString());
        private readonly List<IDisposable> _factories = new();

        private HttpClient Client(string setting, string value) => Client((setting, value));

        private HttpClient Client(params (string Setting, string Value)[] settings)
        {
            var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(b =>
            {
                b.UseSetting("DataDirectory", _dataDir);
                foreach (var (setting, value) in settings) b.UseSetting(setting, value);
            });
            _factories.Add(factory);
            return Browser(factory);
        }

        // A separate cookie jar each time, like a different phone.
        private static HttpClient Browser(WebApplicationFactory<Program> factory)
        {
            return factory.CreateClient(new WebApplicationFactoryClientOptions
            {
                AllowAutoRedirect = false,
                BaseAddress = new Uri("https://localhost"),
            });
        }

        private static Task<HttpResponseMessage> SignIn(HttpClient client, string password) =>
            client.PostAsync("/login", new FormUrlEncodedContent(new Dictionary<string, string> { ["password"] = password }));

        [Fact]
        public async Task PasswordIsNeededForPagesAndApi()
        {
            var client = Client("SitePassword", "test-only");
            Assert.Equal(HttpStatusCode.Redirect, (await client.GetAsync("/")).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync("/api/words")).StatusCode);

            Assert.Equal(HttpStatusCode.Unauthorized, (await SignIn(client, "wrong")).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync("/api/words")).StatusCode);

            Assert.Equal(HttpStatusCode.Redirect, (await SignIn(client, "test-only")).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/words")).StatusCode);
        }

        [Fact]
        public async Task GuessingIsLimited()
        {
            var client = Client("SitePassword", "test-only");
            for (var i = 0; i < 10; i++) await SignIn(client, "wrong");
            Assert.Equal(HttpStatusCode.TooManyRequests, (await SignIn(client, "test-only")).StatusCode);
        }

        [Fact]
        public async Task OnAzureWithoutAPasswordEverythingIsBlocked()
        {
            var client = Client("WEBSITE_SITE_NAME", "some-site");
            Assert.Equal(HttpStatusCode.ServiceUnavailable, (await client.GetAsync("/")).StatusCode);
            Assert.Equal(HttpStatusCode.ServiceUnavailable, (await client.GetAsync("/api/words")).StatusCode);
            Assert.Equal(HttpStatusCode.ServiceUnavailable, (await SignIn(client, "")).StatusCode);
        }

        [Fact]
        public async Task EnglishPasswordOpensOnlyTheEnglishSectionAndKeepsScoresApart()
        {
            var hers = Client(("SitePassword", "test-only"), ("EnglishPassword", "test-english"));
            var mine = Browser((WebApplicationFactory<Program>)_factories[^1]);

            var signIn = await SignIn(hers, "test-english");
            Assert.Equal("/english", signIn.Headers.Location!.OriginalString);
            Assert.Equal("/", (await SignIn(mine, "test-only")).Headers.Location!.OriginalString);

            Assert.Equal(HttpStatusCode.Forbidden, (await hers.GetAsync("/api/words")).StatusCode);
            Assert.Equal(HttpStatusCode.Forbidden, (await hers.DeleteAsync($"/api/words/{Guid.NewGuid()}")).StatusCode);
            Assert.Equal("/english", (await hers.GetAsync("/vocabulary")).Headers.Location!.OriginalString);

            (await hers.PostAsJsonAsync("/api/english/progress/polite-chase", new { Correct = true })).EnsureSuccessStatusCode();
            Assert.Contains("polite-chase", await hers.GetStringAsync("/api/english/progress"));
            Assert.Equal("{}", await mine.GetStringAsync("/api/english/progress"));
            Assert.Equal(HttpStatusCode.OK, (await mine.GetAsync("/api/words")).StatusCode);

            Assert.Equal(HttpStatusCode.BadRequest,
                (await hers.PostAsJsonAsync("/api/english/progress/Not%20An%20Id", new { Correct = true })).StatusCode);
        }

        [Fact]
        public async Task WithoutAnEnglishPasswordAnEmptyOneDoesNotSignIn()
        {
            var client = Client("SitePassword", "test-only");
            Assert.Equal(HttpStatusCode.Unauthorized, (await SignIn(client, "")).StatusCode);
        }

        public void Dispose()
        {
            _factories.ForEach(f => f.Dispose());
            if (Directory.Exists(_dataDir)) Directory.Delete(_dataDir, true);
        }
    }
}
