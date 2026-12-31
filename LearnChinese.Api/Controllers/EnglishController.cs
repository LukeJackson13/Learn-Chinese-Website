using System.ComponentModel.DataAnnotations;
using LearnChinese.Api.Security;
using LearnChinese.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace LearnChinese.Api.Controllers
{
    /// <summary>Scores for the business English section. Each signed-in person has their own.</summary>
    [ApiController]
    [Route("api/english/progress")]
    public class EnglishController : ControllerBase
    {
        private readonly PhraseProgressService _progress;

        public EnglishController(PhraseProgressService progress)
        {
            _progress = progress;
        }

        [HttpGet]
        public IReadOnlyDictionary<string, PhraseScore> Get() => _progress.GetAll(SiteLock.LearnerOf(User));

        [HttpPost("{phraseId}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public ActionResult<PhraseScore> Record([RegularExpression("^[a-z0-9-]{1,60}$")] string phraseId, PhraseAnswerRequest request)
        {
            var score = _progress.Record(SiteLock.LearnerOf(User), phraseId, request.Correct);
            return score == null ? BadRequest() : score;
        }

        public record PhraseAnswerRequest(bool Correct);
    }
}
