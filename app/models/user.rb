class User < ApplicationRecord
  has_secure_password

  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, presence: true, length: { minimum: 8 }, if: -> { new_record? || password.present? }
  validate :password_strength, if: -> { password.present? }

  before_validation :set_default_role

  private

  def password_strength
    unless password.match?(/[A-Z]/)
      errors.add(:password, "deve conter pelo menos uma letra maiúscula")
    end

    unless password.match?(/[^a-zA-Z0-9\s]/)
      errors.add(:password, "deve conter pelo menos um caractere especial (ex: *, $, %, #, @, etc.)")
    end
  end

  def set_default_role
    self.role ||= "admin"
  end
end
