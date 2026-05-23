Rails.application.routes.draw do
  resources :posts
  root "home#index"

  get "/login", to: "sessions#new", as: :login
  post "/login", to: "sessions#create"

  get "/notepad", to: "notes#index", as: :notepad
end
