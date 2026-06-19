using BrewHaven.Api.DTOs;
using BrewHaven.Api.Models;
using Microsoft.IdentityModel.Tokens;
using MongoDB.Driver;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace BrewHaven.Api.Services
{
    public class AuthService
    {
        private readonly MongoDbService _db;
        private readonly IConfiguration _config;

        public AuthService(MongoDbService db, IConfiguration config)
        {
            _db = db;
            _config = config;
        }

        public async Task<AuthResponseDto?> LoginAsync(LoginDto loginDto)
        {
            var user = await _db.Users.Find(u => u.Email == loginDto.Email).FirstOrDefaultAsync();
            if (user == null || !BCrypt.Net.BCrypt.Verify(loginDto.Password, user.PasswordHash))
            {
                return null;
            }

            var token = GenerateJwtToken(user);
            return new AuthResponseDto
            {
                Token = token,
                User = new UserDto
                {
                    Id = user.Id!,
                    FullName = user.FullName,
                    Email = user.Email,
                    Role = user.Role,
                    ProfileImageUrl = user.ProfileImageUrl
                }
            };
        }

        public async Task<AuthResponseDto?> RegisterAsync(RegisterDto registerDto, string? profileImageUrl)
        {
            var existingUser = await _db.Users.Find(u => u.Email == registerDto.Email).FirstOrDefaultAsync();
            if (existingUser != null)
            {
                throw new Exception("Email already exists");
            }

            var user = new User
            {
                FullName = registerDto.FullName,
                Email = registerDto.Email,
                PhoneNumber = registerDto.PhoneNumber,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(registerDto.Password),
                Role = "Customer",
                ProfileImageUrl = profileImageUrl
            };

            await _db.Users.InsertOneAsync(user);

            var token = GenerateJwtToken(user);
            return new AuthResponseDto
            {
                Token = token,
                User = new UserDto
                {
                    Id = user.Id!,
                    FullName = user.FullName,
                    Email = user.Email,
                    Role = user.Role,
                    ProfileImageUrl = user.ProfileImageUrl
                }
            };
        }

        private string GenerateJwtToken(User user)
        {
            var jwtSecret = _config["JWT_SECRET"] ?? _config["Jwt:Secret"];
            if (string.IsNullOrEmpty(jwtSecret))
            {
                throw new Exception("JWT Secret is not configured");
            }
            
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id!),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role),
                new Claim("FullName", user.FullName)
            };

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(7),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public async Task SeedAdminAsync()
        {
            var adminEmail = _config["ADMIN_EMAIL"] ?? _config["Admin:Email"];
            var adminPassword = _config["ADMIN_PASSWORD"] ?? _config["Admin:Password"];

            if (!string.IsNullOrEmpty(adminEmail) && !string.IsNullOrEmpty(adminPassword))
            {
                var existingAdmin = await _db.Users.Find(u => u.Email == adminEmail).FirstOrDefaultAsync();
                if (existingAdmin == null)
                {
                    var admin = new User
                    {
                        FullName = "System Admin",
                        Email = adminEmail,
                        PhoneNumber = "0000000000",
                        PasswordHash = BCrypt.Net.BCrypt.HashPassword(adminPassword),
                        Role = "Admin"
                    };
                    await _db.Users.InsertOneAsync(admin);
                }
            }
        }
    }
}
