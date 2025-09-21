# /user/register Endpoint Documentation

## Description
Registers a new user by validating input fields. Returns a JWT token along with user details upon successful registration.

## HTTP Method
POST

## Request Body
- **fullname** (object):
  - **firstname** (string, required, minimum 3 characters)
  - **lastname** (string, optional, minimum 3 characters if provided)
- **email** (string, required, valid email format, minimum 5 characters)
- **password** (string, required, minimum 6 characters)

### Example Response

- **user** (object):
  - **fullname** (object).
    - **firstname** (string,  minimum 3 characters)
    - **lastname** (string,  minimum 3 characters if provided)
  - **email** (string,  valid email format, minimum 5 characters)
  - **password** (string,  minimum 6 characters)
- **token**(String): JWT token

# /users/login Endpoint Documentation

## Description
Logs in an existing user by verifying email and password. Returns a JWT token along with user details upon successful login.

## HTTP Method
POST

## Endpoint
/users/login

## Request Body
- **email** (string, required, valid email format)
- **password** (string, required, minimum 6 characters)

## Responses

### 200 OK
- **Description:** User logged in successfully.
- **Response Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user123",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

### 400 Bad Request
- **Description:** Validation errors.

### 401 Unauthorized
- **Description:** Invalid email or password.

### Example Response

- **user** (object):
  - **fullname** (object).
    - **firstname** (string,  minimum 3 characters)
    - **lastname** (string,  minimum 3 characters if provided)
  - **email** (string,  valid email format, minimum 5 characters)
  - **password** (string,  minimum 6 characters)
- **token**(String): JWT token

# /users/profile Endpoint Documentation

## Description
Retrieves the profile information of the currently authenticated user.

## HTTP Method
GET

## Endpoint
/users/profile

## Authentication
Requires JWT token in Authorization header or cookie.

## Response

### 200 OK
```json
{
  "id": "user123",
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com"
}
```

### 401 Unauthorized
- **Description:** Missing or invalid authentication token

# /users/logout Endpoint Documentation

## Description
Logs out the current user by invalidating their JWT token and clearing cookies.

## HTTP Method
GET

## Endpoint
/users/logout

## Authentication
Requires JWT token in Authorization header or cookie.

## Response

### 200 OK
```json
{
  "message": "Logged out"
}
```

### 401 Unauthorized
- **Description:** Missing or invalid authentication token

### Example Response

- **user** (object):
  - **fullname** (object).
    - **firstname** (string,  minimum 3 characters)
    - **lastname** (string,  minimum 3 characters if provided)
  - **email** (string,  valid email format, minimum 5 characters)
  
  ## `/users/logout` Endpoint

  ### Description

  Logout the current user and blacklist the token provided in cookie or headers

  ### HTTP Method

  `GET`

  ### Authentication

  Requires a valid JWT token in the Authorization header or cookie.

# Captain Endpoints Documentation

# /captain/register Endpoint

## Description
Registers a new captain with vehicle details. Returns the captain details upon successful registration.

## HTTP Method
POST

## Endpoint
/captain/register

## Request Body
- **fullname** (object):
  - **firstname** (string, required, minimum 3 characters)
  - **lastname** (string, optional, minimum 3 characters if provided)
- **email** (string, required, valid email format)
- **password** (string, required, minimum 6 characters)
- **vehicle** (object):
  - **color** (string, required, minimum 3 characters)
  - **plate** (string, required, minimum 3 characters)
  - **capacity** (number, required)
  - **vehicleType** (string, required, enum: ['car', 'motorcycle', 'auto'])


### Example Response


**user** (object):
  - **fullname** (object).
    - **firstname** (string): User's first name
    - **lastname** (string): User's last name
  - **email** (string): User's email address
  - **password** (string): User's password
  - **vehicle** (object)
     - **color** (string) vehicle color
     - **capacity** (number) vehicle capacity
     - **vehicleType** (string) vehicle type
     -**plate** (string) vehicle number plate

- **token**(String): JWT token

## Captain Routes


