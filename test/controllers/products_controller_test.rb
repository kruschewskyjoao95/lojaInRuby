require "test_helper"

class ProductsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @product = Product.create!(
      name: "Vestido Crochê Diana",
      description: "Lindo vestido longo feito à mão.",
      price: 289.90,
      category: "Crochê",
      image_url: "https://example.com/image.jpg",
      active: true
    )
  end

  test "should get index" do
    get root_url
    assert_response :success
    assert_select "h1", "A leveza e elegância do feito à mão"
  end

  test "should show product" do
    get product_url(@product)
    assert_response :success
    assert_select "h1", @product.name
  end
end
