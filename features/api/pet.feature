@api
Feature: Pet API

  # Positive Cases
  Scenario: Add a new pet successfully
    When I send POST request to "/pet" with body:
      """
      { "id": 1, "name": "doggie", "status": "available" }
      """
    Then response status should be 200
    And response body should contain "doggie"

  Scenario: Get an existing pet by ID
    When I send GET request to "/pet/1"
    Then response status should be 200

  Scenario: Update an existing pet
    When I send PUT request to "/pet" with body:
      """
      { "id": 1, "name": "doggie_updated", "status": "sold" }
      """
    Then response status should be 200
    And response body should contain "doggie_updated"

  Scenario: Find pets by status
    When I send GET request to "/pet/findByStatus?status=available"
    Then response status should be 200
    And response body should contain "available"

  Scenario: Delete a pet by ID
    When I send DELETE request to "/pet/1"
    Then response status should be 200

  # Negative Cases
Scenario: Add a pet with invalid body returns 200 but incomplete response
    When I send POST request to "/pet" with body:
        """
        { "invalid": "data" }
        """
    Then response status should be 200
    And response body should contain "id"

Scenario: Get a pet that does not exist
    When I send GET request to "/pet/999999"
    Then response status should be 404

Scenario: Update pet with invalid body
    When I send PUT request to "/pet" with body:
      """
      { "name_only": "badrequest" }
      """
    Then response status should be 200

Scenario: Delete a non-existing pet
    When I send DELETE request to "/pet/999999"
    Then response status should be 404

Scenario: Find pets by invalid status
    When I send GET request to "/pet/findByStatus?status=unknownStatus"
    Then response status should be 200
    And response body should be empty
