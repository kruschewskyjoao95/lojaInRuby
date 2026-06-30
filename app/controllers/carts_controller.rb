class CartsController < ApplicationController
  before_action :initialize_cart

  def show
    @cart_items = []
    @total = 0.0

    session[:cart].each do |product_id, quantity|
      product = Product.find_by(id: product_id, active: true)
      if product
        item_total = product.price * quantity
        @cart_items << { product: product, quantity: quantity, total: item_total }
        @total += item_total
      end
    end
  end

  def add
    product_id = params[:product_id].to_s
    quantity = (params[:quantity] || 1).to_i

    if Product.exists?(product_id)
      session[:cart][product_id] ||= 0
      session[:cart][product_id] += quantity
      flash[:notice] = "Produto adicionado ao carrinho!"
    else
      flash[:alert] = "Produto não encontrado."
    end

    redirect_back fallback_location: root_path
  end

  def remove
    product_id = params[:product_id].to_s
    session[:cart].delete(product_id)
    flash[:notice] = "Produto removido do carrinho."
    redirect_to cart_path
  end

  def update_quantity
    product_id = params[:product_id].to_s
    quantity = params[:quantity].to_i

    if quantity > 0
      session[:cart][product_id] = quantity
      flash[:notice] = "Quantidade atualizada."
    else
      session[:cart].delete(product_id)
      flash[:notice] = "Produto removido do carrinho."
    end

    redirect_to cart_path
  end

  def clear
    session[:cart] = {}
    flash[:notice] = "Carrinho esvaziado."
    redirect_to cart_path
  end

  private

  def initialize_cart
    session[:cart] ||= {}
  end
end
