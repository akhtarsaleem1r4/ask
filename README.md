# PDF SaaS Platform - Monorepo

A production-grade, multi-platform PDF SaaS web application similar to Sejda.com.

## 🚀 Features

### Core PDF Tools (40+)
- **Edit & Sign**: Edit PDF, Sign PDF, Annotate, Flatten
- **Split**: Split PDF, Extract Pages, Remove Pages
- **Merge**: Merge PDF, Alternate & Mix
- **Convert**: PDF to Word/Excel/PowerPoint/JPG/PNG, Word/Excel/HTML to PDF
- **Security**: Protect PDF, Unlock PDF, Redact
- **Compress**: Compress PDF, Optimize PDF
- **Utilities**: Rotate, Crop, Resize, Watermark, Page Numbers, Header/Footer, OCR, Repair

### Platform Features
- **Multi-language**: 29+ languages with URL-based locale prefixes
- **Freemium Model**: Anonymous usage without signup
- **Real-time Processing**: WebSocket/SSE for task status updates
- **Developer API**: HTML-to-PDF REST endpoint with rate limiting
- **Desktop App**: Electron/Tauri app for offline processing
- **Workflows**: Configurable task-chain system

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (Next.js)                      │
│  React 18 + TypeScript + Tailwind CSS + i18next             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway (Express)                     │
│  JWT Auth • Rate Limiting • File Upload • WebSocket         │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
    ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
    │   Redis     │  │ PostgreSQL  │  │  AWS S3     │
    │  (Caching)  │  │  (Prisma)   │  │  (Storage)  │
    └─────────────┘  └─────────────┘  └─────────────┘
                              │
                              ▼
    ┌─────────────────────────────────────────────────────────┐
    │           PDF Processing Service (Java)                 │
    │   Apache PDFBox • iText 7 • Tesseract4J (OCR)          │
    └─────────────────────────────────────────────────────────┘
                              │
                              ▼
    ┌─────────────────────────────────────────────────────────┐
    │         HTML-to-PDF Service (Puppeteer)                 │
    │   Headless Chromium with full API parameter support    │
    └─────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
pdf-saas/
├── apps/
│   ├── web/              # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/      # App router pages
│   │   │   ├── components/
│   │   │   ├── lib/      # Utilities, hooks, store
│   │   │   └── types/
│   │   └── package.json
│   └── api/              # Express backend
│       ├── src/
│       │   ├── routes/
│       │   ├── middleware/
│       │   ├── services/
│       │   └── types/
│       └── package.json
├── services/
│   └── pdf-engine/       # Java PDF processing
├── packages/
│   └── ui/               # Shared UI components
├── prisma/
│   └── schema.prisma     # Database schema
├── infra/
│   ├── docker/
│   └── k8s/
├── docker-compose.yml
├── turbo.json
└── package.json
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **i18n**: i18next
- **File Upload**: react-dropzone

### Backend
- **Runtime**: Node.js 20
- **Framework**: Express
- **Database**: PostgreSQL + Prisma ORM
- **Cache**: Redis
- **Auth**: JWT + Google OAuth2
- **Queue**: Bull (Redis-based)

### PDF Processing
- **Java**: Apache PDFBox, iText 7
- **OCR**: Tesseract4J
- **HTML-to-PDF**: Puppeteer/Playwright

### Infrastructure
- **Container**: Docker + Docker Compose
- **Cloud**: AWS (ECS Fargate, RDS, ElastiCache, S3, CloudFront)
- **CI/CD**: GitHub Actions
- **Monitoring**: Sentry, Datadog

## 🚦 Getting Started

### Prerequisites
- Node.js 20+
- Java 17+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

### Development Setup

1. **Clone the repository**
```bash
git clone https://github.com/your-org/pdf-saas.git
cd pdf-saas
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

4. **Start infrastructure services**
```bash
docker-compose up -d postgres redis localstack clamav
```

5. **Run database migrations**
```bash
cd prisma && npx prisma migrate dev
```

6. **Start development servers**
```bash
npm run dev
```

This starts:
- Web frontend: http://localhost:3000
- API server: http://localhost:3001

## 💳 Pricing Plans

| Plan | Price | Tasks/Hour | Max File Size | Features |
|------|-------|------------|---------------|----------|
| Free | $0 | 10 | 10 MB | Basic tools |
| Week Pass | $5 | 100 | 500 MB | All tools, 7 days |
| Monthly | $7.50/mo | 200 | 500 MB | All tools, API access |
| Annual | $63/yr | 500 | 500 MB | All tools, priority support |

**Team Volume Discounts:**
- 2-4 seats: 10% off
- 5-24 seats: 20% off
- 25-49 seats: 40% off
- 50+ seats: 60% off

## 🔒 Security & Privacy

- HTTPS everywhere with HSTS
- OWASP-compliant input validation
- File type whitelisting
- Malware scanning (ClamAV)
- GDPR compliant
- Files permanently deleted after 1 hour
- CSP headers
- 256-bit SSL encryption

## 🌍 Localization

Supported languages (29+):
English, German, French, Spanish, Portuguese, Italian, Dutch, Polish, Russian, Japanese, Chinese (Simplified & Traditional), Korean, Arabic, Hebrew, Hindi, Turkish, Vietnamese, Thai, Indonesian, Malay, Filipino, Swedish, Danish, Finnish, Norwegian, Czech, Slovak, Hungarian, Romanian

RTL support for Arabic and Hebrew.

## 📊 Developer API

### HTML to PDF Endpoint

```bash
curl -X POST https://api.pdfsaas.com/v2/html-pdf \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com",
    "options": {
      "pageSize": "A4",
      "pageOrientation": "portrait",
      "viewportWidth": 1920,
      "waitForSelector": ".content-loaded"
    }
  }'
```

### Error Codes
- `200` - Success
- `400` - Bad Request
- `403` - Forbidden (Pro feature)
- `413` - Payload Too Large
- `429` - Too Many Requests
- `450` - Payment Required
- `500` - Internal Server Error
- `550` - Service Unavailable

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# API tests
cd apps/api && npm run test
```

## 📄 License

Proprietary - All rights reserved.

## 📞 Support

- Email: hi@pdfsaas.com
- Documentation: https://docs.pdfsaas.com
- Status: https://status.pdfsaas.com
