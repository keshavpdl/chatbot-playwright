Feature: Login to keepme application  

@KeepmeCRM @smoke 
Scenario: Login to keepme CRM application
  Given user navigates to the CRM application
  And user logs in to CRM with valid credentials 
  And user waits for 10 seconds   
  And user clicks on switchToSales
  And user waits for 10 seconds 
  And user clicks on Leads
  And user waits for 5 seconds
  And user search for lead name
  And user waits for 10 seconds
  And user clicks on new created Lead
  And user waits for 10 seconds
  Then verify lead status
  Then verify outcome status
  And user waits for 10 seconds

@PerfectgymCRM @smoke 
Scenario: Login to perfectgym CRM application
  Given user navigates to the perfectgym CRM application
  And user logs in to perfectgym CRM with valid credentials

@KeepmeAPI @smoke
Scenario: Login to keepme API
  Given user logs in to Keepme CRM via API
  Then lead should exist in Keepme CRM via API
  