# Book of Uncertainty

A React application that tracks and visualizes bidding data with a subtle countdown system. The application updates daily at midnight local time to show the current status of bids.

This project is inspired by a friend who is always full of life. She gathered all the bids and tracked them on her white board diligently. Thanks **HP** for all your effort - you motivated me greatly to get it all done.🥹

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS Modules

## Prerequisites

Before you begin, ensure you have installed:

- Node.js (v18 or higher)
- npm (v9 or higher)

## Getting Started

1. Clone the repository:

```bash
git clone [your-repository-url]
cd book-of-uncertainty
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Preview production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── bar-chart/
│   ├── header/
│   └── footer/
├── data/
│   ├── bidding.json
│   └── constants.ts
├── App.tsx
└── main.tsx
```

## Key Features

- Daily updates at midnight local time
- Visualization of active and eliminated bids
- Automatic calculation of days since closure
- "Responsive" design with CSS modules
- ~~no there will not be any horizontal scrolling~~

## Data Structure

The bidding data is stored in `src/data/bidding.json` with the following format:

```json
{
  "[bidder_initial]": number_of_days
}
```

## Configuration

The application uses several constants defined in `src/data/constants.ts`:

- `DATES`: Time-related constants
- `STATUS`: Application status flags
- `STATS`: Statistical values for charts

## Deployment

To deploy the application:

1. Build the project:

```bash
npm run build
```

2. The built files will be in the `dist/` directory, ready for deployment to your preferred hosting service.

## Development Notes

- The application updates once per day at midnight local time
- The main calculation logic is in the `calculateDays` function in `App.tsx`
- All dates are handled in local time zone

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT License

Copyright (c) 2024 Book of Uncertainty

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```

```
