using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class OrderService
    {
        private readonly MongoDbService _db;

        public OrderService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<List<Order>> GetAllOrdersAsync() =>
            await _db.Orders.Find(_ => true).ToListAsync();

        public async Task<List<Order>> GetOrdersByUserIdAsync(string userId) =>
            await _db.Orders.Find(x => x.UserId == userId).ToListAsync();

        public async Task<Order?> GetOrderByIdAsync(string id) =>
            await _db.Orders.Find(x => x.Id == id).FirstOrDefaultAsync();

        public async Task CreateOrderAsync(Order newOrder) =>
            await _db.Orders.InsertOneAsync(newOrder);

        public async Task UpdateOrderStatusAsync(string id, string status)
        {
            var update = Builders<Order>.Update
                .Set(o => o.Status, status)
                .Set(o => o.UpdatedAt, DateTime.UtcNow);
            await _db.Orders.UpdateOneAsync(x => x.Id == id, update);
        }
    }
}
