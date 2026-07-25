# Upcoming Delivery

This context describes the personalised communication for a customer's upcoming cat-food delivery.

## Language

**Customer**:
A person whose cats and active subscriptions determine an upcoming delivery.
_Avoid_: User, account

**Active Cat**:
A cat whose subscription is active and whose name and pouch price contribute to the customer's upcoming delivery.
_Avoid_: Eligible cat, subscribed cat

**Upcoming Delivery**:
The next cat-food delivery for a Customer with at least one Active Cat. A Customer without Active Cats has no Upcoming Delivery.
_Avoid_: Order, shipment

**Delivery Total**:
The combined pouch prices of all Active Cats in an Upcoming Delivery.
_Avoid_: Order price, total price

**Pouch Size**:
A category from A to F representing how much food a cat needs and determining that cat's pouch price.
_Avoid_: Portion, meal size

**Free Gift**:
An additional benefit included with an Upcoming Delivery when its Delivery Total exceeds £120.
_Avoid_: Reward, discount
