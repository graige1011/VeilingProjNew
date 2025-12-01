using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace VeilingKlok.Migrations
{
    /// <inheritdoc />
    public partial class PlainPassword : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PasswordHash",
                table: "Gebruikers");

            migrationBuilder.AddColumn<string>(
                name: "Password",
                table: "Gebruikers",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Password",
                table: "Gebruikers");

            migrationBuilder.AddColumn<string>(
                name: "PasswordHash",
                table: "Gebruikers",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
