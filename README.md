(Gacha Endpoint Documentation)
List of accessible endpoints for the gacha lottery system:

1.Draw Gacha
-URL: POST /api/gacha/play
-Body (JSON): { "user_name": "User Name" }
-Function: Executes a draw. Per the rules, each user is limited to 5 attempts per day. Returns a prize if won, or a "zonk" message if lost or if the quota has been depleted.

2.View User Gacha History
-URL: GET /api/gacha/history?user_name=User Name
-Query Parameter: user_name
-Function: Displays the complete history of gacha attempts made by a specific user, including the prizes obtained.

3.Check Prize Quota
-URL: GET /api/gacha/prizes
-Function: Shows a list of all available prizes, their initial starting quota, and the remaining stock currently available.

4.View Winners List
-URL: GET /api/gacha/winners
-Function: Displays a list of users who have won in each prize category. Usernames are masked to maintain privacy in accordance with regulations.
