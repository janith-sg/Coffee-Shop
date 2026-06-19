using BrewHaven.Api.Models;
using MongoDB.Driver;

namespace BrewHaven.Api.Services
{
    public class CartService
    {
        private readonly MongoDbService _db;

        public CartService(MongoDbService db)
        {
            _db = db;
        }

        public async Task<Cart?> GetCartByUserIdAsync(string userId)
        {
            var cart = await _db.Carts.Find(c => c.UserId == userId).FirstOrDefaultAsync();
            if (cart == null)
            {
                cart = new Cart { UserId = userId, Items = new List<CartItem>() };
                await _db.Carts.InsertOneAsync(cart);
            }
            return cart;
        }

        public async Task UpdateCartAsync(string userId, Cart updatedCart)
        {
            updatedCart.UpdatedAt = DateTime.UtcNow;
            await _db.Carts.ReplaceOneAsync(c => c.UserId == userId, updatedCart, new ReplaceOptions { IsUpsert = true });
        }
        
        public async Task ClearCartAsync(string userId)
        {
            var cart = await GetCartByUserIdAsync(userId);
            cart!.Items.Clear();
            await UpdateCartAsync(userId, cart);
        }
    }
}
