E-BILL DATABASE SAMPLE DATA FILES
==================================

This folder contains separate data files for each database table:

1. customers_data.txt    - Customer account information
2. bills_data.txt        - Electricity bills data
3. complaints_data.txt   - Customer complaints data
4. payments_data.txt     - Payment transaction records
5. feedbacks_data.txt    - Customer feedback data

USAGE:
------
Copy the SQL statements from these files and execute them in your database console (H2 Console) or include them in your data.sql file.

TEST ACCOUNTS:
--------------
Username: admin     | Password: hello | Role: ADMIN
Username: john123   | Password: hello | Role: CUSTOMER
Username: jane456   | Password: hello | Role: CUSTOMER
Username: sme123    | Password: hello | Role: SME
Username: mike789   | Password: hello | Role: CUSTOMER

BILL STATUSES:
--------------
- PAID: Completed payments
- UNPAID: Current pending bills
- OVERDUE: Late bills with additional fees

COMPLAINT STATUSES:
-------------------
- PENDING: New complaints
- IN_PROGRESS: Being worked on
- RESOLVED: Completed complaints

PAYMENT METHODS:
----------------
- ONLINE: Online payment
- CARD: Credit/Debit card
- UPI: UPI payment
- BANK_TRANSFER: Bank transfer
- CASH: Cash payment