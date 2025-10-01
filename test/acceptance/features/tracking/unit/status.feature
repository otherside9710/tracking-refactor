Feature: Unit Status Management
  As a logistics operator
  I want to list and filter units by their status
  So that I can track shipments effectively

  Scenario: List units by status
    Given I have several units with different statuses
    When I search for units with status "IN_TRANSIT"
    Then I should receive a paginated list
    And all units should have status "IN_TRANSIT"