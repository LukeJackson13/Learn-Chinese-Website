using System.Text.Json.Serialization;
using LearnChinese.Api.Security;
using LearnChinese.Api.Services;
using LearnChinese.Api.Swagger;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers()
    .AddJsonOptions(o => o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    // swagger.json is the source for client/src/generated/api.d.ts (npm run generate:api), so keep it precise.
    options.SupportNonNullableReferenceTypes();
    // Lets a reference to another type be marked nullable (e.g. Stats.WordOfTheDay is Word?).
    options.UseAllOfToExtendReferenceSchemas();
    options.SchemaFilter<RequireNonNullablePropertiesFilter>();
});

// Where your words and progress are saved. Defaults to App_Data next to the app; on Azure the DataDirectory
// setting points it at /home/data, which survives redeploys (each deploy replaces the app's own folder).
var dataDir = builder.Configuration["DataDirectory"] ?? Path.Combine(builder.Environment.ContentRootPath, "App_Data");
builder.Services.AddSingleton(_ => new VocabularyService(dataDir));
builder.Services.AddSingleton<QuizService>();
builder.Services.AddSingleton(_ => new PhraseProgressService(dataDir));
builder.Services.AddSiteLock(builder.Configuration, dataDir);

var app = builder.Build();

// Configure the HTTP request pipeline.
// First, so nothing (pages, pictures or API) is served before you sign in.
app.UseSiteLock();
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Serves the built React app (client/ builds into wwwroot). In development, use the Vite dev server instead.
app.UseDefaultFiles();
app.UseStaticFiles();

app.UseAuthorization();

app.MapControllers();

// Any non-API route goes to React Router.
app.MapFallbackToFile("index.html");

app.Run();

// Lets the integration tests start the app with WebApplicationFactory<Program>.
public partial class Program { }
