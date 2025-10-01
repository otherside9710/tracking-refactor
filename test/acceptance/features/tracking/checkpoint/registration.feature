Feature: Checkpoint Registration and Validation
  As a logistics operator
  I want to register tracking checkpoints
  So that I can update the status of shipments

  Scenario: Register a new checkpoint
    Given I have a unit with ID "UNIT001"
    When I register a checkpoint with status "IN_TRANSIT"
    Then the checkpoint should be created successfully
    And the unit status should be "IN_TRANSIT"

  Scenario: Data validation when registering checkpoint
    Given I have a unit with ID "UNIT002"
    When I try to register a checkpoint without location
    Then I should receive a validation error
    And the checkpoint should not be created