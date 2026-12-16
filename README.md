# Automated Bus Alley Management System using RFID
---

The management system for a bus terminal: RFID cards identify each bus at the gate, the system
records every departure, and the terminal's fees are worked out from those records.

The web interface was rebuilt in December 2026. The hardware, the readers and the records are the
same ones.

## Authenticated RFID cards

Every card the terminal has issued, with the bus it belongs to, its plate and when it was
registered. The counts along the top are the cards in service and the buses at the gate.

![Authenticated cards](docs/screenshots/cards.jpg)

The same list as a table, which sorts, filters by company and date, and searches.

![Authenticated cards, as a table](docs/screenshots/cards-table.jpg)

A new card is added by holding it against the admin reader; the page fills the card ID in as it is
scanned.

![Adding a card](docs/screenshots/add-card.jpg)

## Data analytics

Departures and fees per month, the share of the terminal taken by each company, and the busiest
buses of the year.

![Data analytics](docs/screenshots/analytics.jpg)

## Bus departed records

Every departure the gate recorded, with the time, the company, the plate, the card and the fee.

![Departed buses](docs/screenshots/departed.jpg)

Filtered to one company, with the totals following the filter.

![Departed buses, filtered](docs/screenshots/departed-search.jpg)

## Compute revenue

A company and a month give the departures, the fee per bus and the total, ready to print.

![Compute revenue](docs/screenshots/revenue.jpg)

The statement it prints, itemised by departure.

![Billing statement](docs/screenshots/statement.jpg)

## Saved billing statements

Every statement the terminal has produced, kept as a PDF.

![Billing statement files](docs/screenshots/billing-files.jpg)

---

> COMPONENTS:
  * ESP32 WROOM 32 (NODE MCU)
  * MFRC522 RFID READER
  * MIFARE 1KB CLASSIC RFID CARD
  * SERVO MOTOR
  * I2C 16X2 LCD SCREEN
  * THERMAL PRINTER

---

## HARDWARE CONFIGURATION:

> MFRC522 PINS TO ESP32 (ADMIN RFID READER)

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND  (GRAY) |
| 3V3          | VIN  (RED)  |
| 22           | RST  (YELLOW)|
| 19           | MISO (ORANGE)|
| 23           | MOSI (BROWN) |
| 18           | SCK  (BLUE)|
| 5            | SDA  (VIOLET)|


> MFRC522 PINS TO ESP32 (TOLL GATE RFID READER)

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND (19~21)  | GND  (BLACK)|
| 3V3 (ALWAYS) | VIN  (WHITE)|
| 17           | RST  (YELLOW)|
| 19           | MISO (BROWN)|
| 23           | MOSI (RED)  |
| 18           | SCK  (ORANGE)|
| 16            | SDA  (GREEN)|


> SD CARD MODULE PINS TO ESP32

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND  (BLACK)|
| 5V           | VIN  (WHITE)|
| 5            | CS   (GREEN)|
| 23           | MOSI (RED)  |
| 18           | SCK  (ORANGE)|
| 19 (220k R)  | MISO (BROWN) |

> SERVO MOTOR PINS TO ESP32 | MAGNETIC CONTACTOR

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND (BROWN) |
| 5V           | VIN (RED)   |
| 25           | GPIO 25 (ORANGE)|

> RELAY PINS TO ESP32 | MAGNETIC CONTACTOR

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND (BROWN) |
| 5V           | VIN (RED)   |
| 13           | GPIO 13 (ORANGE)|

> ULTRASONIC SENSOR PINS TO ESP32

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND         |
| 5V           | VIN         |
| 26           | TRIGGER (BLUE)  |
| 27           | ECHO (VIOLET)|

> I2C 20X4 LCD SCREEN PINS TO ESP32

| PIN NO.      | LABEL       |
| -----------  | ----------- |
| GND          | GND         |
| 5V           | VIN         |
| 21           | SDA (BLUE)  |
| 22           | SCL (VIOLET)|





	

		
		
		
		
 		
		
		  
