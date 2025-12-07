# GitHub Actions CI/CD Pipeline

This repository includes automated CI/CD pipelines using GitHub Actions to streamline development and deployment processes.

## Pipeline Overview

### Backend CI/CD Pipeline (`backend-deploy.yml`)

The backend pipeline is triggered when:
- Code is pushed to the `main` branch and includes changes in the `backend/` directory
- Pull requests are opened against the `main` branch with changes in the `backend/` directory

#### Pipeline Stages

1. **Test Stage**
   - Runs on every push and pull request
   - Sets up Node.js 22 environment
   - Installs dependencies using `npm ci`
   - Executes test suite with coverage
   - Uploads test coverage to Codecov (optional)

2. **Deploy Stage**
   - Only runs on successful tests for pushes to `main` branch
   - Uses the `development` environment protection rules
   - Configures AWS credentials
   - Installs Serverless Framework globally
   - Deploys to AWS using `npm run deploy:dev`

## Required Secrets

To use this pipeline, configure the following secrets in your GitHub repository settings (Settings → Secrets and variables → Actions):

### AWS Deployment Secrets
- `AWS_ACCESS_KEY_ID`: Your AWS access key ID with deployment permissions
- `AWS_SECRET_ACCESS_KEY`: Your AWS secret access key

### Environment Variables
- `FRONTEND_URL`: URL of your frontend application (e.g., `https://yourapp.vercel.app`)
- `OPENAI_API_KEY`: OpenAI API key for AI services (if using OpenAI)
- `GOOGLE_API_KEY`: Google API key for AI services (if using Google AI)

## AWS Permissions

The AWS user/role should have the following permissions:
- CloudFormation full access (for Serverless Framework)
- Lambda full access
- DynamoDB full access
- SNS full access
- Cognito full access
- S3 access for Serverless deployment artifacts
- IAM permissions to create/manage service roles

## Environment Protection Rules

The pipeline uses GitHub's environment protection feature:
- Environment name: `development`
- Can be configured with additional protection rules like required reviewers

## Local Development

To run the same commands locally:

```bash
# Run tests
cd backend
npm test

# Deploy to development
cd backend
npm run deploy:dev
```

## Monitoring Deployments

- View deployment status in the Actions tab of your GitHub repository
- Failed deployments will show detailed error logs
- Successful deployments will output the API Gateway endpoints

## Customization

### Adding Environment-Specific Deployments

To add production deployments, you can:

1. Create a new job in the workflow for production
2. Add environment-specific secrets
3. Trigger on release tags or manual workflow dispatch

Example production job:
```yaml
deploy-prod:
  needs: test
  runs-on: ubuntu-latest
  if: github.event_name == 'release'
  environment: production
  steps:
    # Similar steps but using deploy:prod
```

### Adding Slack/Discord Notifications

Add notification steps to inform your team about deployment status:

```yaml
- name: Slack Notification
  if: always()
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

## Troubleshooting

### Common Issues

1. **AWS Credentials Invalid**
   - Verify AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY are correct
   - Ensure the AWS user has necessary permissions

2. **Serverless Deployment Fails**
   - Check if AWS resources already exist
   - Verify region settings in serverless.yml
   - Check CloudFormation stack status in AWS console

3. **Tests Failing**
   - Review test output in the Actions logs
   - Ensure all environment variables are set for tests
   - Check if tests pass locally

4. **Node Version Mismatch**
   - Ensure the Node.js version in the workflow matches your local development
   - Update the `node-version` in the workflow if needed

## Security Considerations

- Never commit AWS credentials to the repository
- Use GitHub's encrypted secrets for sensitive data
- Regularly rotate AWS access keys
- Consider using AWS IAM roles for GitHub Actions (OIDC) for enhanced security
- Review and limit AWS permissions to minimum required

## Next Steps

Consider adding:
- Frontend deployment pipeline
- Database migration scripts
- Security scanning (SAST/DAST)
- Performance testing
- Multi-environment deployments (staging, production)
- Automated rollback on deployment failures