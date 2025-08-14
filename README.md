# Job Portal with Free and Paid Posting Options

A modern job portal application that allows users to post jobs for free or with blockchain integration for enhanced features.

## Features

### Job Posting Options

1. **Free Job Posting**
   - Post jobs without any payment
   - Jobs are immediately visible in the feed
   - No blockchain integration required
   - Perfect for testing or small businesses

2. **Paid Job Posting**
   - Post jobs with 0.001 ETH payment
   - Full blockchain integration
   - Payment logging on-chain
   - Enhanced visibility and features

### Key Components

- **Dashboard**: View recent job opportunities
- **Job Feed**: Browse all available jobs with filtering options
- **Post Job**: Choose between free and paid posting
- **User Authentication**: Secure login and registration

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- MetaMask (for paid job posting)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd RiseosAssignment-main
```

2. Install server dependencies:
```bash
cd server
npm install
```

3. Install client dependencies:
```bash
cd ../client
npm install
```

4. Set up environment variables in `server/.env`:
```
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:3000
```

5. Start the server:
```bash
cd ../server
npm start
```

6. Start the client:
```bash
cd ../client
npm start
```

## Usage

### Posting a Free Job

1. Navigate to "Post Job" from the dashboard
2. Select "Free Posting" option
3. Fill in job details (title, description, skills, etc.)
4. Click "Post Job (Free)"
5. Your job will appear immediately in the job feed

### Posting a Paid Job

1. Navigate to "Post Job" from the dashboard
2. Select "Paid Posting" option
3. Ensure MetaMask is connected
4. Fill in job details
5. Click "Pay & Post Job (0.001 ETH)"
6. Confirm the transaction in MetaMask
7. Your job will be posted with blockchain integration

### Viewing Jobs

- **Dashboard**: See recent job opportunities
- **Jobs Page**: Browse all jobs with filtering options
  - All Jobs: View both free and paid jobs
  - Free Jobs: View only free job postings
  - Paid Jobs: View only paid job postings

## Technical Details

### Backend

- **Express.js** server with MongoDB
- **JWT authentication** for secure job posting
- **Job model** with support for both free and paid postings
- **RESTful API** for job management

### Frontend

- **React** with modern hooks
- **Tailwind CSS** for styling
- **Axios** for API communication
- **Responsive design** for all devices

### Blockchain Integration

- **Ethereum** smart contracts for paid jobs
- **MetaMask** integration for wallet connection
- **Payment logging** on-chain
- **Job verification** through blockchain

## API Endpoints

- `GET /jobs` - Get all jobs (public)
- `POST /jobs` - Create a new job (requires authentication)
- `GET /jobs/:id` - Get specific job details (public)
- `POST /jobs/match` - Get job match score
- `POST /jobs/suggest` - Get job suggestions based on skills

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. 