# Tommy Print: AWS Deployment Guide & Social Media Strategy

**Prepared by:** Manus AI  
**Date:** December 7, 2025  
**Version:** 1.0

---

## Executive Summary

This document provides a comprehensive guide for deploying the Tommy Print web application to Amazon Web Services (AWS) and outlines a strategic approach to social media marketing. The goal is to help Tommy Print increase sales, generate more customer leads, and establish a stronger digital presence in Singapore's custom printing market.

The web application has been built with modern technologies including React, TypeScript, Node.js, and MySQL, featuring WhatsApp integration for instant customer communication, contact forms, quotation request systems, and an admin dashboard for managing inquiries.

---

## Part 1: AWS Deployment Guide

### 1.1 Architecture Overview

The recommended AWS architecture for Tommy Print follows a serverless-first approach to minimize costs while ensuring scalability and reliability.

| Component | AWS Service | Purpose | Estimated Cost |
|-----------|-------------|---------|----------------|
| Frontend Hosting | S3 + CloudFront | Static file hosting with global CDN | $5-10/month |
| Backend API | API Gateway + Lambda | Serverless API endpoints | $3-5/month |
| Database | RDS MySQL (t3.micro) | Customer data storage | $15-20/month |
| Email Service | SES | Transactional emails | $0.10/1000 emails |
| DNS Management | Route 53 | Domain management | $0.50/month |
| SSL Certificates | ACM | Free SSL/TLS certificates | Free |
| **Total Estimated** | | | **$25-40/month** |

### 1.2 Prerequisites

Before beginning the deployment process, ensure you have the following:

1. An AWS account with administrative access
2. AWS CLI installed and configured on your local machine
3. Node.js 18+ and pnpm installed
4. A registered domain name (optional but recommended)
5. Access to the Tommy Print codebase

### 1.3 Step-by-Step Deployment

#### Step 1: Set Up AWS Account and IAM

Create an IAM user with programmatic access and attach the following policies:

- AmazonS3FullAccess
- CloudFrontFullAccess
- AWSLambda_FullAccess
- AmazonAPIGatewayAdministrator
- AmazonRDSFullAccess
- AmazonSESFullAccess
- AmazonRoute53FullAccess

Configure the AWS CLI with your credentials:

```bash
aws configure
# Enter your Access Key ID, Secret Access Key, and preferred region (ap-southeast-1 for Singapore)
```

#### Step 2: Create S3 Bucket for Frontend

Create an S3 bucket to host the static frontend files:

```bash
# Create the bucket
aws s3 mb s3://tommyprint-frontend --region ap-southeast-1

# Enable static website hosting
aws s3 website s3://tommyprint-frontend --index-document index.html --error-document index.html

# Set bucket policy for public access
aws s3api put-bucket-policy --bucket tommyprint-frontend --policy '{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::tommyprint-frontend/*"
  }]
}'
```

#### Step 3: Set Up CloudFront Distribution

Create a CloudFront distribution for global content delivery:

1. Navigate to CloudFront in the AWS Console
2. Create a new distribution with the S3 bucket as the origin
3. Configure the following settings:
   - Origin Domain: tommyprint-frontend.s3.ap-southeast-1.amazonaws.com
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Allowed HTTP Methods: GET, HEAD, OPTIONS
   - Cache Policy: CachingOptimized
   - Price Class: Use Only North America and Europe (or All Edge Locations for global reach)

4. Note the CloudFront distribution domain (e.g., d1234567890.cloudfront.net)

#### Step 4: Set Up RDS MySQL Database

Create a MySQL database instance:

```bash
aws rds create-db-instance \
  --db-instance-identifier tommyprint-db \
  --db-instance-class db.t3.micro \
  --engine mysql \
  --engine-version 8.0 \
  --master-username admin \
  --master-user-password <your-secure-password> \
  --allocated-storage 20 \
  --vpc-security-group-ids <your-security-group-id> \
  --availability-zone ap-southeast-1a \
  --backup-retention-period 7 \
  --publicly-accessible
```

After the database is created, run the schema migrations:

```bash
# Update DATABASE_URL in your environment
export DATABASE_URL="mysql://admin:<password>@<rds-endpoint>:3306/tommyprint"

# Run migrations
cd /home/ubuntu/tommyprint
pnpm db:push
```

#### Step 5: Deploy Backend with Lambda

Package and deploy the backend API:

```bash
# Build the backend
pnpm build

# Create Lambda function
aws lambda create-function \
  --function-name tommyprint-api \
  --runtime nodejs18.x \
  --handler dist/index.handler \
  --role arn:aws:iam::<account-id>:role/lambda-execution-role \
  --zip-file fileb://dist.zip \
  --timeout 30 \
  --memory-size 256 \
  --environment Variables="{DATABASE_URL=<your-database-url>,JWT_SECRET=<your-jwt-secret>}"
```

#### Step 6: Configure API Gateway

Create an API Gateway to expose the Lambda function:

1. Create a new REST API in API Gateway
2. Create a proxy resource (/{proxy+})
3. Set up Lambda proxy integration
4. Deploy to a stage (e.g., "prod")
5. Note the API endpoint URL

#### Step 7: Set Up SES for Email

Configure Amazon SES for sending emails:

1. Verify your domain in SES
2. Add DNS records for domain verification
3. Request production access (to send to any email address)
4. Update the application with SES credentials

#### Step 8: Deploy Frontend

Build and deploy the frontend to S3:

```bash
# Build the frontend
cd /home/ubuntu/tommyprint
pnpm build

# Sync to S3
aws s3 sync dist/ s3://tommyprint-frontend --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id <distribution-id> --paths "/*"
```

#### Step 9: Configure Custom Domain (Optional)

If you have a custom domain:

1. Request an SSL certificate in ACM (us-east-1 region for CloudFront)
2. Add the domain as an alternate domain name in CloudFront
3. Create Route 53 records pointing to CloudFront

### 1.4 Environment Variables

The following environment variables must be configured:

| Variable | Description | Example |
|----------|-------------|---------|
| DATABASE_URL | MySQL connection string | mysql://user:pass@host:3306/db |
| JWT_SECRET | Secret for JWT signing | random-32-character-string |
| VITE_API_URL | Backend API URL | https://api.tommyprint.com.sg |
| AWS_SES_REGION | SES region | ap-southeast-1 |
| NOTIFICATION_EMAIL | Admin notification email | admin@tommyprint.com.sg |

### 1.5 Monitoring and Maintenance

Set up monitoring using AWS CloudWatch:

1. Enable CloudWatch Logs for Lambda functions
2. Create alarms for error rates and latency
3. Set up billing alerts to monitor costs
4. Enable S3 access logging for security auditing

---

## Part 2: Social Media Strategy

### 2.1 Current State Analysis

Tommy Print currently has an Instagram presence with regular posts showcasing their custom sticker products. The website now includes WhatsApp integration for instant customer communication, which serves as a bridge between social media engagement and direct sales inquiries.

### 2.2 Strategic Objectives

The social media strategy aims to achieve the following objectives over the next 12 months:

| Objective | Target | Timeline |
|-----------|--------|----------|
| Increase Instagram followers | +50% growth | 6 months |
| Generate leads via social media | 20+ inquiries/month | 3 months |
| Improve engagement rate | 5%+ average | 6 months |
| Establish Facebook presence | 500+ followers | 6 months |
| Drive website traffic | 30% from social | 6 months |

### 2.3 Platform Strategy

#### Instagram (Primary Platform)

Instagram is the most suitable platform for Tommy Print due to its visual nature and strong presence among small business owners and creative professionals in Singapore.

**Content Pillars:**

1. **Product Showcases (40%)** - High-quality images and videos of custom stickers, labels, and printed materials
2. **Customer Success Stories (25%)** - Feature customer projects and testimonials
3. **Behind-the-Scenes (15%)** - Show the printing process, team, and workspace
4. **Educational Content (15%)** - Tips on design, branding, and packaging
5. **Promotional Offers (5%)** - Limited-time deals and seasonal promotions

**Posting Schedule:**

| Day | Content Type | Best Time |
|-----|--------------|-----------|
| Monday | Product showcase | 12:00 PM |
| Wednesday | Customer story | 7:00 PM |
| Friday | Behind-the-scenes | 5:00 PM |
| Sunday | Educational tip | 10:00 AM |

#### Facebook (Secondary Platform)

Facebook serves as a secondary platform for reaching a broader audience and running targeted advertising campaigns.

**Strategy:**

1. Create a Facebook Business Page linked to Instagram
2. Cross-post Instagram content with platform-specific captions
3. Join and engage in Singapore small business groups
4. Run targeted lead generation ads to business owners

#### WhatsApp Business (Customer Communication)

The WhatsApp integration on the website serves as the primary channel for converting social media interest into actual inquiries.

**Best Practices:**

1. Respond to inquiries within 1 hour during business hours
2. Use quick replies for common questions
3. Send order updates and delivery notifications
4. Follow up with customers after delivery for reviews

### 2.4 Content Calendar Template

A monthly content calendar should be maintained to ensure consistent posting:

**Week 1: Product Focus**
- Monday: New product feature
- Wednesday: Material comparison
- Friday: Production video
- Sunday: Design tip

**Week 2: Customer Focus**
- Monday: Customer project showcase
- Wednesday: Testimonial post
- Friday: Before/after transformation
- Sunday: FAQ answer

**Week 3: Brand Building**
- Monday: Team introduction
- Wednesday: Company values
- Friday: Sustainability efforts
- Sunday: Industry news

**Week 4: Promotion**
- Monday: Special offer announcement
- Wednesday: Limited-time deal
- Friday: Bundle promotion
- Sunday: Week recap

### 2.5 Hashtag Strategy

Use a mix of branded, industry, and location-based hashtags:

**Branded Hashtags:**
- #TommyPrint
- #TommyPrintSG
- #MakeYourMessageStick

**Industry Hashtags:**
- #CustomStickers
- #StickerPrinting
- #LabelPrinting
- #PackagingDesign
- #BrandingDesign

**Location Hashtags:**
- #SingaporeBusiness
- #SGSmallBusiness
- #SingaporePrinting
- #MadeInSingapore

### 2.6 Engagement Strategy

Building a community requires active engagement:

1. **Respond to all comments** within 2 hours
2. **Like and comment** on customer posts featuring Tommy Print products
3. **Share user-generated content** to Stories with proper credit
4. **Run monthly giveaways** to boost engagement
5. **Collaborate with local influencers** in the small business space

### 2.7 Lead Generation Tactics

Convert social media followers into customers:

1. **Instagram Stories with "Swipe Up"** (or link sticker) to quote request page
2. **Bio link** directing to the website with UTM tracking
3. **WhatsApp CTA** in posts encouraging direct inquiries
4. **Facebook Lead Ads** targeting Singapore business owners
5. **Retargeting campaigns** for website visitors who didn't convert

### 2.8 Performance Metrics

Track the following metrics monthly:

| Metric | Tool | Target |
|--------|------|--------|
| Follower growth | Instagram Insights | +10%/month |
| Engagement rate | Instagram Insights | >5% |
| Website clicks | UTM tracking | +20%/month |
| WhatsApp inquiries | Manual tracking | 20+/month |
| Conversion rate | CRM | >10% |

### 2.9 Budget Allocation

Recommended monthly social media budget:

| Item | Budget | Notes |
|------|--------|-------|
| Content creation | $200-300 | Photography, graphics |
| Paid advertising | $300-500 | Facebook/Instagram ads |
| Influencer collaborations | $200-400 | Quarterly partnerships |
| Tools & software | $50-100 | Scheduling, analytics |
| **Total** | **$750-1,300/month** | |

---

## Part 3: Maintenance Guide

### 3.1 Regular Maintenance Tasks

**Daily:**
- Monitor WhatsApp inquiries and respond promptly
- Check admin dashboard for new contacts and quotations
- Review social media comments and messages

**Weekly:**
- Review website analytics
- Update social media content calendar
- Check AWS CloudWatch for any errors
- Backup database

**Monthly:**
- Review and optimize AWS costs
- Analyze social media performance metrics
- Update website content as needed
- Review and respond to customer feedback

**Quarterly:**
- Security audit of AWS resources
- Update dependencies and apply patches
- Review and update social media strategy
- Analyze lead conversion rates

### 3.2 Troubleshooting Common Issues

| Issue | Solution |
|-------|----------|
| Website not loading | Check CloudFront distribution status, verify S3 bucket |
| Forms not submitting | Check Lambda function logs, verify database connection |
| WhatsApp not working | Verify phone number format, check WhatsApp Business status |
| Slow page load | Invalidate CloudFront cache, optimize images |
| Email not sending | Check SES sending limits, verify domain |

### 3.3 Support Resources

For technical support:
- AWS Documentation: https://docs.aws.amazon.com
- React Documentation: https://react.dev
- Tailwind CSS: https://tailwindcss.com

For business support:
- WhatsApp Business: https://business.whatsapp.com
- Instagram for Business: https://business.instagram.com
- Facebook Business Suite: https://business.facebook.com

---

## Conclusion

This document provides a comprehensive roadmap for deploying the Tommy Print web application to AWS and implementing an effective social media strategy. By following these guidelines, Tommy Print can establish a strong digital presence, generate more leads, and ultimately increase sales.

The combination of a modern, WhatsApp-enabled website with a strategic social media presence positions Tommy Print to capture the growing demand for custom printing services in Singapore's vibrant small business ecosystem.

For questions or assistance with implementation, please reach out to the development team.

---

*Document prepared by Manus AI - December 2025*
