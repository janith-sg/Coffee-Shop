using BrewHaven.Api.Configurations;
using BrewHaven.Api.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class MongoDbService
    {
        private readonly IMongoDatabase _database;

        public MongoDbService(IConfiguration configuration)
        {
            var connectionString = configuration["MONGODB_URI"] ?? configuration["MongoDb:ConnectionString"];
            var mongoClient = new MongoClient(connectionString);
            _database = mongoClient.GetDatabase(configuration["MongoDb:DatabaseName"]);
        }

        public IMongoCollection<User> Users => _database.GetCollection<User>("users");
        public IMongoCollection<Product> Products => _database.GetCollection<Product>("products");
        public IMongoCollection<Category> Categories => _database.GetCollection<Category>("categories");
        public IMongoCollection<Order> Orders => _database.GetCollection<Order>("orders");
        public IMongoCollection<Cart> Carts => _database.GetCollection<Cart>("cart");
        public IMongoCollection<Branch> Branches => _database.GetCollection<Branch>("branches");
        public IMongoCollection<Review> Reviews => _database.GetCollection<Review>("reviews");
        public IMongoCollection<Contact> Contacts => _database.GetCollection<Contact>("contacts");
        public IMongoCollection<Subscriber> Subscribers => _database.GetCollection<Subscriber>("subscribers");
        public IMongoCollection<Favourite> Favourites => _database.GetCollection<Favourite>("favourites");
    }
}
