require "test_helper"

class CartsControllerTest < ActionDispatch::IntegrationTest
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

  test "should get show (empty cart)" do
    get cart_url
    assert_response :success
    assert_select "p", "Seu carrinho está vazio."
  end

  test "should add product to cart" do
    post add_cart_url, params: { product_id: @product.id, quantity: 1 }
    assert_redirected_to root_path
    follow_redirect!
    assert_select ".cart-badge", "1"
  end

  test "should remove product from cart" do
    post add_cart_url, params: { product_id: @product.id, quantity: 2 }
    post remove_cart_url, params: { product_id: @product.id }
    assert_redirected_to cart_path
  end
end
