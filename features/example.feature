Feature: Playwright documentation homepage
  As a visitor to the Playwright documentation site
  I want to navigate the homepage and key pages
  So that I can find information about Playwright

  Background:
    Given I am on the Playwright homepage

  @smoke
  Scenario: Homepage displays the correct title
    Then the page title should contain "Playwright"

  @regression
  Scenario: Get started link is visible on homepage
    Then the "Get started" link should be visible

  @slow @regression
  Scenario: Navigate to the intro page via Get started
    When I click the "Get started" link
    Then the URL should contain "/docs/intro"
