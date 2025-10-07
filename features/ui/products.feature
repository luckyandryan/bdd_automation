Feature: Products Page
  Verify the Products Page displays correctly and allows user interactions

  Scenario: Verify app title is displayed
    Given the user opens the app
    And the user is on the Products page
    Then the app title should be visible

  Scenario: Verify menu icon is displayed
    Then the menu icon should be visible

  Scenario: Verify rating stars are displayed for each product
    Then the rating stars should be visible for each product

  Scenario: Verify product titles are displayed
    Then the following product titles should be visible
      | Sauce Labs Backpack         |
      | Sauce Labs Backpack (green) |
      | Sauce Labs Backpack (orange)|
      | Sauce Labs Backpack (red)   |
  
  Scenario: Verify non-existent product title is not visible
    Then the following product titles should NOT be visible
      | Fake Product |

  Scenario: Verify product prices are correct
    Then the following product prices should be visible
      | $ 29.99 |
      | $ 29.99 |
      | $ 29.99 |
      | $ 29.99 |

  Scenario: Verify incorrect product price is not displayed
    Then the following product prices should NOT be visible
      | $ 99.99 |

  Scenario: Verify cart button is visible
    Then the cart button should be visible

  Scenario: Verify product detail page does not open for invalid product
    When the user clicks on a non-existent product image
    Then the product detail page should NOT open

  Scenario: Verify product images are clickable
    When the user clicks on the first product image
    Then the product detail page should open
  
  Scenario: Verify product detail page displays correct title
    Given the user is on the Product detail page
    Then the product detail title should be visible

  Scenario: Verify product rating is displayed correctly
    Then the product rating should be visible with 5 stars
  
  Scenario: Verify user can't add to cart with quantity less than 1
    When the user tries to set quantity to 0
    Then the add to cart button should be disabled

  Scenario: Verify add to cart is functional
    When the user clicks on increase quantity button 3 times
    Then the user clicks add to cart button
    Then user click cart button
    Then the cart page should open with 3 item
    Then the proceed to checkout button should be visible
  
  Scenario: Verify remove item from cart
    When the user clicks remove button for the item in cart
    Then the cart should be empty with message
      | Oh no! Your cart is empty. Fill it up with swag to complete your purchase. |
  
  Scenario: Verify proceed to checkout button is not visible when cart is empty
    Then the proceed to checkout button should NOT be visible