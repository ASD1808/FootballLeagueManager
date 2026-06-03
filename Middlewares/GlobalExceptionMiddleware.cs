using System.Net;
using System.Text.Json;

namespace FootballLeagueManager.Middlewares
{
    public class GlobalExceptionMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<GlobalExceptionMiddleware> _logger;

        public GlobalExceptionMiddleware(RequestDelegate next, ILogger<GlobalExceptionMiddleware> logger)
        {
            _next = next;

            // Aici bifăm cerința de Logging (2p) - Logger-ul built-in din .NET
            _logger = logger;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                // Încearcă să ruleze request-ul normal
                await _next(context);
            }
            catch (Exception ex)
            {
                // Dacă "crapă" ceva pe parcurs, prindem eroarea aici
                _logger.LogError(ex, "A apărut o eroare neașteptată în aplicație!");
                await HandleExceptionAsync(context, ex);
            }
        }

        private static Task HandleExceptionAsync(HttpContext context, Exception exception)
        {
            context.Response.ContentType = "application/json";

            // Setăm status code 500 (cerut explicit la proiect)
            context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;

            var response = new
            {
                StatusCode = context.Response.StatusCode,
                Message = "A apărut o eroare internă la nivelul serverului. Ne cerem scuze!",
                Detail = exception.Message // Returnăm detaliul tehnic pentru a te ajuta la debug
            };

            return context.Response.WriteAsync(JsonSerializer.Serialize(response));
        }
    }
}