Feature: Tracking History
  As a logistics operator
  I want to query tracking history
  So that I can view the journey of a shipment

  Scenario: Query tracking history
    Given I have a unit with tracking ID "TRK001"
    And it has several registered checkpoints
    When I query the tracking history
    Then I should see a paginated list of checkpoints
    And it should be ordered by date