Feature: Tracking Checkpoint Management
  As a logistics operator
  I want to register and query tracking checkpoints
  To keep shipment status updated

  Scenario: Register a new checkpoint
    Given I have a unit with ID "UNIT001"
    When I register a checkpoint with status "IN_TRANSIT"
    Then the checkpoint should be created successfully
    And the unit status should be "IN_TRANSIT"

  Scenario: Query tracking history
    Given I have a unit with tracking ID "TRK001"
    And it has several registered checkpoints
    When I query the tracking history
    Then I should see a paginated list of checkpoints
    And it should be ordered by date

  Scenario: List units by status
    Given I have several units with different statuses
    When I search for units with status "IN_TRANSIT"
    Then I should receive a paginated list
    And all units should have status "IN_TRANSIT"

  Scenario: Data validation when registering checkpoint
    Given I have a unit with ID "UNIT002"
    When I try to register a checkpoint without location
    Then I should receive a validation error
    And the checkpoint should not be created