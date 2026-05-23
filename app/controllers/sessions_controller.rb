class SessionsController < ApplicationController
  def new
  end

  def create
    # Placeholder: authentication logic goes here.
    redirect_to root_path, notice: "Login submitted!"
  end
end
