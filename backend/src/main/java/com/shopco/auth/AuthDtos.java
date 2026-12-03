package com.shopco.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public class AuthDtos {

    public record RegisterRequest(
            @NotBlank(message = "Name is required")
            String name,

            @NotBlank(message = "Email is required")
            @Email(message = "Invalid email format")
            String email,

            @NotBlank(message = "Password is required")
            @Size(min = 6, message = "Password must be at least 6 characters")
            String password
    ) {}

    public record LoginRequest(
            @NotBlank(message = "Email is required")
            @Email(message = "Invalid email format")
            String email,

            @NotBlank(message = "Password is required")
            String password
    ) {}

    public record UserProfileResponse(
            UUID id,
            String name,
            String email,
            Role role,
            String phone,
            String address
    ) {
        public static UserProfileResponse from(User user) {
            return new UserProfileResponse(
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getRole(),
                    user.getPhone(),
                    user.getAddress()
            );
        }
    }

    public record UpdateProfileRequest(
            @NotBlank(message = "Name is required")
            String name,
            String phone,
            String address
    ) {}

    public record AuthResponse(
            String token,
            UserProfileResponse user
    ) {}

    public record UpdateCredentialsRequest(
            @NotBlank(message = "Current password is required")
            String currentPassword,

            @Email(message = "Invalid email format")
            String newEmail,

            @Size(min = 6, message = "New password must be at least 6 characters")
            String newPassword
    ) {}
}
