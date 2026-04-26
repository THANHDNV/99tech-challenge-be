# 99Tech Challenge - Problem 6

## Task

Write the specification for a software module on the API service (backend application server).

1. Create a documentation for this module on a `README.md` file.
2. Create a diagram to illustrate the flow of execution.
3. Add additional comments for improvement you may have in the documentation.
4. Your specification will be given to a backend engineering team to implement.

## Software Requirements

1. We have a website with a score board, which shows the top 10 user’s scores.
2. We want live update of the score board.
3. User can do an action (which we do not need to care what the action is), completing this action will increase the user’s score.
4. Upon completion the action will dispatch an API call to the application server to update the score.
5. We want to prevent malicious users from increasing scores without authorisation.

## Breakdown

After reviewing the above requirements, I have identified some of the key points

1. The score board will show the top 10 user's scores with live update
2. A certain action will dispatch API call to update the user's score
3. Prevent unauthorized users from increasing score

## Proposal

### Diagram

![Diagram](Diagram.png)

### The score board will show the top 10 user's scores with live update

To solve this issue, I'm suggesting we will use Redis and Websocket

The top 10 user's info will be stored into Redis, including their userId, score, and some simple data.
Whenever we increase the user's score, after increasing, we will check if the updating user's score made it to the top 10 by comparing it to the data in Redis, and then updating the top 10 users data if needed.

To do live update, the backend will need to implement Websocket.
Whenever there is a client connecting to the backend's websocket, we will create a subscription into Redis. Whenever there's a change to the top 10 user data, we will emit an event, and notify to the clients that have subscribed, and will be forwarded to the frontend clients through Websocket
More info on Redis Pub/Sub: https://redis.io/docs/latest/develop/interact/pubsub/

### A certain action will dispatch API call to update the user's score

For this part, there's an issue that I should get clarified. I was wonder if the action will be controlled by us, or it will be handled by a third-party service.

In case the action is controlled and designed by the team, the API to update the score should be a private one. This can be achieved by keeping this API in a private network, and allowing the other service that handle the action to access that private network, too. The other way to do this is just keeping the API in public, but we will use an API key to allow the action's backend to dispatch a request. That way, only the action's backend can request the API.

Other than API key, we can use private/public key pair. The action's backend will hold the private key, the API to increase score will hold the public key. When the action's backend send a request to the increase score API, we will need to add a signature based on the sending data, with the private key. On the API, when receiving the request, we will decode the signature with the public key, see that the decrypted signature match the other data to verify that the request is made with the correct private key.

In case we're using a third-party service to handle the action completion, we will need a public API to allow the third-party service to dispatch a request. In the logic of that API, we will need to validate whether the incoming data in valid, and is coming from the third-party service. Most third-party service, like Google Admob, will include that specification in their documentation. We should also contact the third-party service's team to work that logic out if needed.

### Prevent unauthorized users from increasing score

For this issue, mostly when we applied that above solution, this issue will be resolved along the way.

One of the concern maybe the API key. Once leaked, the malicious users can make any API call to the backend. To handle that, we should implement API key rotation.
