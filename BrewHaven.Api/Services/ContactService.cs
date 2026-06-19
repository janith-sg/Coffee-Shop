using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class ContactService
    {
        private readonly MongoDbService _db;

        public ContactService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<List<Contact>> GetAllMessagesAsync() =>
            await _db.Contacts.Find(_ => true).ToListAsync();

        public async Task CreateMessageAsync(Contact message) =>
            await _db.Contacts.InsertOneAsync(message);
    }
}
