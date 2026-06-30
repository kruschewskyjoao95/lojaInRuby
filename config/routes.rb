Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  root "products#index"
  resources :products, only: [:index, :show]

  # Autenticação
  get "login" => "sessions#new", as: :login
  post "login" => "sessions#create"
  delete "logout" => "sessions#destroy", as: :logout

  namespace :admin do
    resources :products
    resources :users, only: [:index, :create, :destroy]
    root to: "products#index"
  end

  resource :cart, only: [:show] do
    post :add, on: :member
    post :remove, on: :member
    post :update_quantity, on: :member
    delete :clear, on: :member
  end
end
