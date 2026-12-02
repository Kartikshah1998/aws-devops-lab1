# AWS DevOps Lab 1
Dependency-free Node.js demo for Elastic Beanstalk. Run `npm start` or `npm test` (syntax check). Routes: `/`, `/health`, `/version`. Change the version with `npm version patch --no-git-tag-version`, commit and push to the branch monitored by CodePipeline. Verify the new release at `/version` after deployment. No secrets or AWS credentials belong in this repository.
