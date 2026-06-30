class Admin::UsersController < ApplicationController
  before_action :require_admin

  def index
    @users = User.all.order(created_at: :asc)
    @new_user = User.new
  end

  def create
    @user = User.new(user_params)
    @user.role = "admin" # Garante que todo usuário criado pelo painel seja um admin

    if @user.save
      redirect_to admin_users_path, notice: "Acesso liberado com sucesso para #{@user.email}!"
    else
      @users = User.all.order(created_at: :asc)
      @new_user = @user
      render :index, status: :unprocessable_entity
    end
  end

  def destroy
    user = User.find(params[:id])
    
    if user == current_user
      redirect_to admin_users_path, alert: "Você não pode remover o seu próprio acesso."
    elsif User.count <= 1
      redirect_to admin_users_path, alert: "Você não pode remover o último administrador."
    else
      user.destroy
      redirect_to admin_users_path, notice: "Acesso de #{user.email} revogado com sucesso."
    end
  end

  private

  def user_params
    params.require(:user).permit(:email, :password, :password_confirmation)
  end
end
