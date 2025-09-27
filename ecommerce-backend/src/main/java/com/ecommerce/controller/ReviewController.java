package com.ecommerce.controller;

import com.ecommerce.model.Review;
import com.ecommerce.model.User;
import com.ecommerce.service.ReviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/reviews")
@Tag(name = "Reviews", description = "Product review management APIs")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @GetMapping("/product/{productId}")
    @Operation(summary = "Get product reviews", description = "Retrieve all reviews for a specific product")
    public ResponseEntity<List<Review>> getProductReviews(@PathVariable Long productId) {
        List<Review> reviews = reviewService.getProductReviews(productId);
        return ResponseEntity.ok(reviews);
    }

    @PostMapping("/product/{productId}")
    @Operation(summary = "Add review", description = "Add a review for a product")
    public ResponseEntity<?> addReview(@PathVariable Long productId,
                                      @RequestParam Integer rating,
                                      @RequestParam(required = false) String comment,
                                      Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            Review review = reviewService.addReview(user, productId, rating, comment);
            return ResponseEntity.ok(review);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{reviewId}")
    @Operation(summary = "Update review", description = "Update an existing review")
    public ResponseEntity<?> updateReview(@PathVariable Long reviewId,
                                         @RequestParam Integer rating,
                                         @RequestParam(required = false) String comment,
                                         Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            Review review = reviewService.updateReview(user, reviewId, rating, comment);
            return ResponseEntity.ok(review);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }  
  @DeleteMapping("/{reviewId}")
    @Operation(summary = "Delete review", description = "Delete an existing review")
    public ResponseEntity<?> deleteReview(@PathVariable Long reviewId,
                                         Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            reviewService.deleteReview(user, reviewId);
            return ResponseEntity.ok("Review deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}