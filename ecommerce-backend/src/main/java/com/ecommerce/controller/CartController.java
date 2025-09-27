package com.ecommerce.controller;

import com.ecommerce.dto.CartItemRequest;
import com.ecommerce.model.Cart;
import com.ecommerce.model.User;
import com.ecommerce.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/cart")
@Tag(name = "Cart", description = "Shopping cart management APIs")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping
    @Operation(summary = "Get cart items", description = "Retrieve all items in user's cart")
    public ResponseEntity<List<Cart>> getCartItems(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<Cart> cartItems = cartService.getCartItems(user);
        return ResponseEntity.ok(cartItems);
    }

    @PostMapping
    @Operation(summary = "Add to cart", description = "Add a product to the shopping cart")
    public ResponseEntity<?> addToCart(@Valid @RequestBody CartItemRequest request, 
                                      Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            Cart cartItem = cartService.addToCart(user, request);
            return ResponseEntity.ok(cartItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{cartItemId}")
    @Operation(summary = "Update cart item", description = "Update quantity of a cart item")
    public ResponseEntity<?> updateCartItem(@PathVariable Long cartItemId,
                                           @RequestParam Integer quantity,
                                           Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            Cart cartItem = cartService.updateCartItem(user, cartItemId, quantity);
            return ResponseEntity.ok(cartItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }   
 @DeleteMapping("/{cartItemId}")
    @Operation(summary = "Remove from cart", description = "Remove an item from the shopping cart")
    public ResponseEntity<?> removeFromCart(@PathVariable Long cartItemId,
                                           Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            cartService.removeFromCart(user, cartItemId);
            return ResponseEntity.ok("Item removed from cart");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @DeleteMapping
    @Operation(summary = "Clear cart", description = "Remove all items from the shopping cart")
    public ResponseEntity<?> clearCart(Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            cartService.clearCart(user);
            return ResponseEntity.ok("Cart cleared");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}