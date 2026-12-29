using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace LearnChinese.Api.Tests
{
    public class SiteLockTests : IDisposable
    {
        private readonly string _dataDir = Path.Combine(Path.GetTempPath(), "LearnChineseTests", Guid.NewGuid().ToString());
        private readonly List<IDisposable> _factories = new();

        private HttpClient Client(string setting, string value)
        {
            var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(b => b
                .UseSetting("DataDirectory", _dataDir)
                .UseSetting(setting, value));
            _factories.Add(factory);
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

        public void Dispose()
        {
            _factories.ForEach(f => f.Dispose());
            if (Directory.Exists(_dataDir)) Directory.Delete(_dataDir, true);
        }
    }
}
