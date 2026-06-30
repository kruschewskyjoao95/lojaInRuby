class ProductsController < ApplicationController
  before_action :set_product, only: [:show]

  def index
    @categories = Product.where(active: true).pluck(:category).uniq
    @products = Product.where(active: true)

    if params[:category].present?
      @products = @products.where(category: params[:category])
    end
  end

  def show
  end

  private

  def set_product
    @product = Product.find(params[:id])
  end
end
