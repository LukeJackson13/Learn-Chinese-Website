using System.Text.Json;

namespace LearnChinese.Api.Services
{
    public record PhraseScore(int Correct, int Incorrect, DateTime LastPractised);

    /// <summary>
    /// Scores for the business English section, one file per person: english/{learner}.json in the data folder.
    /// The phrases themselves are in client/src/data/businessEnglish.ts; only their ids are stored here.
    /// </summary>
    public class PhraseProgressService
    {
        private const int MaxPhrases = 2000;
        private static readonly JsonSerializerOptions JsonOptions = new() { WriteIndented = true };
        private readonly string _dir;
        private readonly object _lock = new();
        private readonly Dictionary<string, Dictionary<string, PhraseScore>> _scores = new();

        public PhraseProgressService(string dataDir)
        {
            _dir = Path.Combine(dataDir, "english");
        }

        public IReadOnlyDictionary<string, PhraseScore> GetAll(string learner)
        {
            lock (_lock) return new Dictionary<string, PhraseScore>(Load(learner));
        }

        /// <summary>Returns the new score, or null when no more phrases can be stored.</summary>
        public PhraseScore? Record(string learner, string phraseId, bool correct)
        {
            lock (_lock)
            {
                var scores = Load(learner);
                if (!scores.TryGetValue(phraseId, out var old))
                {
                    if (scores.Count >= MaxPhrases) return null;
                    old = new PhraseScore(0, 0, default);
                }

                var score = new PhraseScore(old.Correct + (correct ? 1 : 0), old.Incorrect + (correct ? 0 : 1), DateTime.UtcNow);
                scores[phraseId] = score;
                Directory.CreateDirectory(_dir);
                File.WriteAllText(FileFor(learner), JsonSerializer.Serialize(scores, JsonOptions));
                return score;
            }
        }

        private string FileFor(string learner) => Path.Combine(_dir, learner + ".json");

        private Dictionary<string, PhraseScore> Load(string learner)
        {
            if (_scores.TryGetValue(learner, out var loaded)) return loaded;
            var path = FileFor(learner);
            return _scores[learner] = File.Exists(path)
                ? JsonSerializer.Deserialize<Dictionary<string, PhraseScore>>(File.ReadAllText(path)) ?? new()
                : new();
        }
    }
}
