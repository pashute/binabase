Feature: Backend boot
  Scenario: Backend loads default configuration
    Given no environment variables are set
    When I load the configuration
    Then the default NATS url is used
