# Alexanders website

a website made for Alexanders which is the official civil work community of Alexanderia university

## Tech Stack

this project is made using Next-JS and prisma

## Project Structure

```text
├── .gitignore # removes .env and prisma migrations, etc
├── app # contains the web app
|  ├── api # contains all apis
|  |  ├── attendance
|  |  |  └── route.ts # creates and updates user attendance
|  |  ├── auth # manages auth
|  |  |  ├── login # its just a login, what do you excepect
|  |  |  ├── signup # just a normal signup with alot of data to fill
|  |  |  └── [...nextauth] # manages oauth with google and github
|  |  └── events # returns all events to view
|  ├── dashboard 
|  |  ├── action.ts # generates the user qrcode, gets the user role, and checks if he is reviewed yet
|  |  ├── admin # an admin page
|  |  |  ├── attendanceScanner # a page to scan users qrcodes to record their attendance
|  |  |  |  ├── action.ts # gets the events
|  |  |  |  ├── page.tsx
|  |  |  |  └── _components 
|  |  |  |     └── scanner.tsx # the actual scanner
|  |  |  └── page.tsx
|  |  ├── layout.tsx # a new layout to change the navbar
|  |  ├── page.tsx
|  |  └── _components
|  |     └── VirtualID.tsx # the virtual id with the qrcode
|  ├── globals.css # some styling with fashion
|  ├── layout.tsx # a basic layout for all pages
|  ├── login # just a login page
|  |  ├── page.tsx
|  |  └── _components
|  |     ├── LoginForm.tsx # a form to login using username and password
|  |     └── SignInButton.tsx # login buttons for oauth
|  ├── not-found.tsx # a page for anything you misspelled
|  ├── page.tsx
|  └── signup # a normal sign up page
|     ├── action.ts # checks if the user used oauth or not
|     ├── page.tsx
|     └── _components
|        └── SignUpForm.tsx # the form for signing up 
├── auth.ts # the name is explanatory
├── components
|  └── Navbar.tsx # a navbar template
├── lib # just all the libs i will use
|  └── prisma.ts # a lib for prisma
├── prisma
|  ├── schema.prisma # a schema for the prisma orm
├── public
|  └── Alexander the great.webp # an image of alexander the great
└──  README.md # you are looking at it rn
```

generated using the tree command

```shell
npx tree-cli -a -l 10 --ignore "node_modules,.git,.next,generated,migrations,.env"
```

## APIs

### API refrence

base URL for local host: `http://localhost:3000/api`

### Authentication

this project uses jwt tokens instead of database sessions

Protected routes require a Bearer token in the `Authorization` header:

```http
Authorization: Bearer <your_token>
```

### Endpoints Overview

| Method | Endpoint | Description | requires auth | requires admin |
| :--- | :--- | :--- | :--- | :---|
| POST | /auth/login | logs you in and gives you a token | no | no |
| POST | /auth/signup | signs up the user and fills in his data | no | no |
| PATCH | /auth/signup | fills in data for oauth users | no | no |
|GET | /events | gets all events | no | no |
| POST | /attendance | records attendance | yes | yes |
| GET | /attendance | gets attendance sheet | yes | yes |

### Login

logs you in and stores the jwt token into your browser cookies

* **URL:** POST api/auth/login/

* **Query Parameters:**

|Parameter| Type | Required | description|
| :--- | :--- | :--- | :--- |
| email | String | yes | bro its just your email|
| password | String | yes | just enter your password here|

* **Request Body:**

```json
{
    "email": "your email",
    "password": "your password"
}
```

* **Successful Response 200**

```json
{
    "message": "congrats your now logged in"
}
```

* **Error Response 400**

```json
{
    "error": "either invalid input or invalid json"
}
```

* **Error Response 401**

```json
{
    "error": "invalid credentails"
}
```

### Signup

signs you up and and fills the missing columns if you are oauthed

* **URL:** POST api/auth/signup/

* **Query Parameters:**

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| name | String | yes | your full name |
| email | String | yes | your email |
| password | String | yes | your password|
| college | String | yes | your college name |
| academic year | int | yes | your academic year in college |
| national id | String | yes | your goverment national id number |
| whatsapp number | String | yes | your phone number that has whatsapp on it|
| department | String | yes | the department you want to join |

* **Request Body normal Signup**

```json
{
    "name": "your full name",
    "email": "your email",
    "password": "a strong password",
    "college" : "the college you are in",
    "academic_year" : 1,
    "national_ID" : "your national id number (not gonna reveal mine)",
    "whatsapp number": "your phone number with whatsapp",
    "department": "the departmen you wanna join (Choose programming please)"
}
```

* **Successful Response 201**

```json
{
    "message":"user created",
    "user": {
        "id":"the user uuid",
        "email": "the user email",
        "image": "the user image (if oauthed)",
        "name": "the user full name"
    }
}
```

then redirects you to the dashboard

* **Error Response 400**

```json
{
    "error":"invalid input or invalid json or the user already exists"
}
```

### Oauth Signup

* **URL:** PATCH /api/auth/signup/

* **Query Parameters**

| Parameter| Type | required | description |
| :--- | :---| :--- | :--- |
| name | String | yes | your full name |
| email | String | yes | your email |
| college | String | yes | your college name |
| academic year | int | yes | your academic year in college |
| national id | String | yes | your goverment national id number |
| whatsapp number | String | yes | your phone number that has whatsapp on it|
| department | String | yes | the department you want to join |

* **Request Body Json**

```json
{
    "name": "your full name",
    "email": "your email",
    "college" : "the college you are in",
    "academic_year" : 3,
    "national_ID" : "your national id number (not gonna reveal mine)",
    "whatsapp number": "your phone number with whatsapp",
    "department": "the departmen you wanna join (Choose programming please)"
}
```

* **sucessful Response 200**

```json
{
    "message":"user updated",
    "user": {
        "id":"the user uuid",
        "email": "the user email",
        "image": "the user image",
        "name": "the user full name"
    }
}
```

then redirects to the dashboard

* **Error Response 400**

```json
{
    "error":"either invalid json or invalid input or the user is not oauthed"
}
```

### Events

* **URL:** GET /api/events/

* **QUERY PARAMETERS**

this doesnt take any parameters :)

* **Request Body JSON**

```json
{

}
```

its just empty what do you excepect?

* **Sucessful Response 200**

```json
{
    [
        {
            "id": 12,
            "name": "very fun new year party",
            "date": "2027/01/01"
        }
    ]
}
```

### New Event

* **URL:** POST /api/events/

* **Query parameters:**

|parameters | type | required | description |
| :--- | :--- | :--- | :--- |
| name | string | yes | the name of the new event (must be unique)|
| date | string | yes | the date of the event |
| adminID | string | yes | the id of the user to check his role |

* **Request Body JSON:**

```json
{
    "name": "a cool session about programming",
    "date": "2027/02/16",
    "adminID": "your user id and you must be an admin"
}
```

* **Sucessful Response 201:**

```json
{
    "message":"new event added sucessfully"
}
```

* **Error Response 400**

```json
{
    "error": "invalid json or invalid request"
}
```

* **Error Response 401**

```json
{
    "error": "user is not found (why didnt you login?)"
}
```

* **Error Response 403**

```json
{
    "error": "user is not an admin (dont play dumb)"
}
```

* **Error Response 409:**

```json
{
    "error": "an event with the same name has already been created"
}
```
