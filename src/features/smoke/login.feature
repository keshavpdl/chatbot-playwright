Feature: Login to keepme application

@regression @smoke
Scenario: Login to keepme application
  Given user navigates to the keepme application
  And user logs in to keepme Dashboard with valid credentials
  Then user search for client
  And user select client from table
  And user waits for 5 seconds

  Given user navigates to the CRM application
  And user logs in to CRM with valid credentials
  And user waits for 5 seconds
