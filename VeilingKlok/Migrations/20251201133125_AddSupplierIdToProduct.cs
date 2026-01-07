using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace VeilingKlok.Migrations
{
    /// <inheritdoc />
    public partial class AddSupplierIdToProduct : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "SupplierId",
                table: "Products",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "SupplierId",
                table: "Products");
        }
    }
}
