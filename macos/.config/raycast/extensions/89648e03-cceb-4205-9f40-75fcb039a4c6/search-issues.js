"use strict";var nt=Object.create;var re=Object.defineProperty;var ot=Object.getOwnPropertyDescriptor;var it=Object.getOwnPropertyNames;var st=Object.getPrototypeOf,ut=Object.prototype.hasOwnProperty;var pt=(t,o)=>{for(var e in o)re(t,e,{get:o[e],enumerable:!0})},Ae=(t,o,e,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of it(o))!ut.call(t,n)&&n!==e&&re(t,n,{get:()=>o[n],enumerable:!(r=ot(o,n))||r.enumerable});return t};var Pe=(t,o,e)=>(e=t!=null?nt(st(t)):{},Ae(o||!t||!t.__esModule?re(e,"default",{value:t,enumerable:!0}):e,t)),lt=t=>Ae(re({},"__esModule",{value:!0}),t);var Va={};pt(Va,{default:()=>qa});module.exports=lt(Va);var ae=require("@raycast/api"),pe=require("@raycast/utils"),at=require("lodash"),Re=require("react");var xe=require("@octokit/rest"),ve=require("@raycast/api"),he=require("@raycast/utils"),Te=require("graphql-request");var s=Pe(require("graphql-tag")),$=s.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,yt=s.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${$}
`,x=s.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,W=s.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${x}
`,K=s.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${W}
  ${$}
  ${x}
`,ct=s.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${W}
  ${$}
  ${x}
`,Ee=s.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,Ce=s.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,De=s.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,dt=s.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,_e=s.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${W}
  ${dt}
`,le=s.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 0) {
      totalCount
    }
    latestOpinionatedReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    latestReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${$}
  ${W}
  ${x}
`,St=s.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    latestOpinionatedReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    latestReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${$}
  ${W}
  ${x}
`,It=s.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,fe=s.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,ye=s.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,bt=s.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,gt=s.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,Mt=s.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,mt=s.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Rt=s.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${yt}
`,At=s.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,Pt=s.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${x}
`,Et=s.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Ct=s.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${ct}
`,Dt=s.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${K}
`,_t=s.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${K}
`,ft=s.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Ut=s.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,xt=s.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,vt=s.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ht=s.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Tt=s.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${K}
`,wt=s.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Ee}
`,Ot=s.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Ce}
`,Bt=s.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Ee}
  ${Ce}
`,Lt=s.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${De}
`,qt=s.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${De}
`,Vt=s.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Nt=s.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${_e}
`,Ft=s.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${le}
`,jt=s.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${St}
`,kt=s.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${x}
`,zt=s.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Gt=s.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${It}
`,Ht=s.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Qt=s.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,$t=s.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Wt=s.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Kt=s.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Yt=s.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Xt=s.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Jt=s.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Zt=s.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,ea=s.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ta=s.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,aa=s.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,ra=s.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,na=s.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,oa=s.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${le}
`,ia=s.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${ye}
`,sa=s.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${ye}
`,ua=s.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,pa=s.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,la=s.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${fe}
  ${x}
`,ya=s.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${fe}
`,ca=s.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${K}
`,da=s.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${bt}
`,Sa=s.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ia=s.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,ba=s.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${ye}
`,ga=s.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${x}
  ${_e}
`,Ma=s.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${x}
`,ma=s.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,Ra=s.default`
  query widgetItem($nodeId: ID!) {
    node(id: $nodeId) {
      __typename
      ... on PullRequest {
        ...PullRequestFields
      }
      ... on Issue {
        ...IssueFields
      }
    }
  }
  ${le}
  ${K}
`,Aa=(t,o,e,r)=>t();function Ue(t,o=Aa){return{createLinkedBranch(e,r,n){return o(a=>t.request({document:gt,variables:e,requestHeaders:{...r,...a},signal:n}),"createLinkedBranch","mutation",e)},createRef(e,r,n){return o(a=>t.request({document:Mt,variables:e,requestHeaders:{...r,...a},signal:n}),"createRef","mutation",e)},deleteLinkedBranch(e,r,n){return o(a=>t.request({document:mt,variables:e,requestHeaders:{...r,...a},signal:n}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,n){return o(a=>t.request({document:Rt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,n){return o(a=>t.request({document:At,variables:e,requestHeaders:{...r,...a},signal:n}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,n){return o(a=>t.request({document:Pt,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,n){return o(a=>t.request({document:Et,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,n){return o(a=>t.request({document:Ct,variables:e,requestHeaders:{...r,...a},signal:n}),"issueDetails","query",e)},searchIssues(e,r,n){return o(a=>t.request({document:Dt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchIssues","query",e)},issueByNumber(e,r,n){return o(a=>t.request({document:_t,variables:e,requestHeaders:{...r,...a},signal:n}),"issueByNumber","query",e)},closeIssue(e,r,n){return o(a=>t.request({document:ft,variables:e,requestHeaders:{...r,...a},signal:n}),"closeIssue","mutation",e)},reopenIssue(e,r,n){return o(a=>t.request({document:Ut,variables:e,requestHeaders:{...r,...a},signal:n}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,n){return o(a=>t.request({document:xt,variables:e,requestHeaders:{...r,...a},signal:n}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,n){return o(a=>t.request({document:vt,variables:e,requestHeaders:{...r,...a},signal:n}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,n){return o(a=>t.request({document:ht,variables:e,requestHeaders:{...r,...a},signal:n}),"addIssueToProject","mutation",e)},createIssue(e,r,n){return o(a=>t.request({document:Tt,variables:e,requestHeaders:{...r,...a},signal:n}),"createIssue","mutation",e)},searchIssueMentions(e,r,n){return o(a=>t.request({document:wt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,n){return o(a=>t.request({document:Ot,variables:e,requestHeaders:{...r,...a},signal:n}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,n){return o(a=>t.request({document:Bt,variables:e,requestHeaders:{...r,...a},signal:n}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,n){return o(a=>t.request({document:Lt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,n){return o(a=>t.request({document:qt,variables:e,requestHeaders:{...r,...a},signal:n}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,n){return o(a=>t.request({document:Vt,variables:e,requestHeaders:{...r,...a},signal:n}),"changeProjectStatus","mutation",e)},projectDetails(e,r,n){return o(a=>t.request({document:Nt,variables:e,requestHeaders:{...r,...a},signal:n}),"projectDetails","query",e)},searchPullRequests(e,r,n){return o(a=>t.request({document:Ft,variables:e,requestHeaders:{...r,...a},signal:n}),"searchPullRequests","query",e)},pullRequestDetails(e,r,n){return o(a=>t.request({document:jt,variables:e,requestHeaders:{...r,...a},signal:n}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,n){return o(a=>t.request({document:kt,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,n){return o(a=>t.request({document:zt,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,n){return o(a=>t.request({document:Gt,variables:e,requestHeaders:{...r,...a},signal:n}),"pullRequestCommits","query",e)},closePullRequest(e,r,n){return o(a=>t.request({document:Ht,variables:e,requestHeaders:{...r,...a},signal:n}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,n){return o(a=>t.request({document:Qt,variables:e,requestHeaders:{...r,...a},signal:n}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,n){return o(a=>t.request({document:$t,variables:e,requestHeaders:{...r,...a},signal:n}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,n){return o(a=>t.request({document:Wt,variables:e,requestHeaders:{...r,...a},signal:n}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,n){return o(a=>t.request({document:Kt,variables:e,requestHeaders:{...r,...a},signal:n}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,n){return o(a=>t.request({document:Yt,variables:e,requestHeaders:{...r,...a},signal:n}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,n){return o(a=>t.request({document:Xt,variables:e,requestHeaders:{...r,...a},signal:n}),"addPullRequestToProject","mutation",e)},requestReview(e,r,n){return o(a=>t.request({document:Jt,variables:e,requestHeaders:{...r,...a},signal:n}),"requestReview","mutation",e)},mergePullRequest(e,r,n){return o(a=>t.request({document:Zt,variables:e,requestHeaders:{...r,...a},signal:n}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,n){return o(a=>t.request({document:ea,variables:e,requestHeaders:{...r,...a},signal:n}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,n){return o(a=>t.request({document:ta,variables:e,requestHeaders:{...r,...a},signal:n}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,n){return o(a=>t.request({document:aa,variables:e,requestHeaders:{...r,...a},signal:n}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,n){return o(a=>t.request({document:ra,variables:e,requestHeaders:{...r,...a},signal:n}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,n){return o(a=>t.request({document:na,variables:e,requestHeaders:{...r,...a},signal:n}),"createPullRequest","mutation",e)},initPullRequest(e,r,n){return o(a=>t.request({document:oa,variables:e,requestHeaders:{...r,...a},signal:n}),"initPullRequest","mutation",e)},searchRepositories(e,r,n){return o(a=>t.request({document:ia,variables:e,requestHeaders:{...r,...a},signal:n}),"searchRepositories","query",e)},myLatestRepositories(e,r,n){return o(a=>t.request({document:sa,variables:e,requestHeaders:{...r,...a},signal:n}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,n){return o(a=>t.request({document:ua,variables:e,requestHeaders:{...r,...a},signal:n}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,n){return o(a=>t.request({document:pa,variables:e,requestHeaders:{...r,...a},signal:n}),"commentsForPullRequest","query",e)},dataForRepository(e,r,n){return o(a=>t.request({document:la,variables:e,requestHeaders:{...r,...a},signal:n}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,n){return o(a=>t.request({document:ya,variables:e,requestHeaders:{...r,...a},signal:n}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,n){return o(a=>t.request({document:ca,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryIssues","query",e)},repositoryReleases(e,r,n){return o(a=>t.request({document:da,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryReleases","query",e)},addStar(e,r,n){return o(a=>t.request({document:Sa,variables:e,requestHeaders:{...r,...a},signal:n}),"addStar","mutation",e)},removeStar(e,r,n){return o(a=>t.request({document:Ia,variables:e,requestHeaders:{...r,...a},signal:n}),"removeStar","mutation",e)},myStarredRepositories(e,r,n){return o(a=>t.request({document:ba,variables:e,requestHeaders:{...r,...a},signal:n}),"myStarredRepositories","query",e)},getViewer(e,r,n){return o(a=>t.request({document:ga,variables:e,requestHeaders:{...r,...a},signal:n}),"getViewer","query",e)},getViewerStats(e,r,n){return o(a=>t.request({document:Ma,variables:e,requestHeaders:{...r,...a},signal:n}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,n){return o(a=>t.request({document:ma,variables:e,requestHeaders:{...r,...a},signal:n}),"getViewerStatsDetails","query",e)},widgetItem(e,r,n){return o(a=>t.request({document:Ra,variables:e,requestHeaders:{...r,...a},signal:n}),"widgetItem","query",e)}}}var ce=null,de=null,we=null,Pa=(0,ve.getPreferenceValues)();function Ea({token:t,type:o}){let e=o==="personal"?`token ${t}`:`bearer ${t}`;we=t,ce=Ue(new Te.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),de=new xe.Octokit({auth:t})}var Oe=he.OAuthService.github({personalAccessToken:Pa.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Ea});function C(){if(!ce||!de)throw new Error("GitHub clients not initialized");return{github:ce,octokit:de,token:we}}var H=require("@raycast/api");var l=require("@raycast/api"),j=require("@raycast/utils"),Je=require("react");var R=require("@raycast/api"),He=require("@raycast/utils"),Qe=require("date-fns");var Be=require("@raycast/api");var Y=require("@raycast/api");function v(t){return t?{icon:{source:t.avatarUrl??Y.Icon.Person,mask:Y.Image.Mask.Circle},text:(t.name?t.name:t.login)??"-"}:{icon:Y.Icon.Person,text:"Unknown"}}function Le(t){return[...new Map(t.map(o=>[o.id,o])).values()]}function qe(t){return t?.filter(o=>typeof o=="object"&&o!==null&&"id"in o)??[]}function G(t,o,{suffix:e="s",withNumber:r=!1}={}){let n=`${o}${t!==1?e:""}`;return r?`${t} ${n}`:n}var L=require("@raycast/api");function ne(t){return t.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:L.Color.SecondaryText},text:"Closed as not planned",color:L.Color.Purple}:t.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:L.Color.Purple},text:"Closed as completed",color:L.Color.Purple}:t.closed?{icon:{source:"issue-closed.svg",tintColor:L.Color.Purple},text:"Closed",color:L.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:L.Color.Green},text:"Open",color:L.Color.Green}}function oe(t){return v(t.author)}var Ve=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Ne="sort:updated-desc",Ca=/\brepo:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\b/i,Da=/(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/issues\/|#)(\d+)\b/i,_a=/\b(?:repo|author|assignee|mentions|commenter|involves|team|label|milestone|project|status|head|base|language|is|type|state|user|org|sort|archived|no|review|draft|created|updated|closed|linked|in|comments|interactions|reactions):[^\s]+/gi;function Fe(t,o){let e=t.match(Da);if(e)return{owner:e[1],name:e[2],issueNumber:Number.parseInt(e[3],10)};let r=t.match(Ca),n=o?.replace(/^repo:/,""),a=r?`${r[1]}/${r[2]}`:n?.includes("/")?n:null;if(!a)return null;let S=t.replace(_a," ").replace(/\s+/g," ").trim().match(/^#?(\d+)$/)??t.match(/(?:^|\s)#(\d+)(?:\s|$)/);if(!S)return null;let[p,c]=a.split("/");return!p||!c?null:{owner:p,name:c,issueNumber:Number.parseInt(S[1],10)}}function je(t){return t.replace(/(^|\s)#(\d+)(?=\s|$)/g,"$1$2").trim()}var ke=require("@raycast/utils");function h(){let{github:t}=C(),{data:o}=(0,ke.useCachedPromise)(async()=>(await t.getViewer()).viewer);return o}var i=require("@raycast/api"),ie=require("@raycast/utils"),se=require("react");function D(t){return t?.response?.errors?t.response.errors[0].message:t instanceof Error?t.message:String(t)}var _=require("@raycast/api"),T=require("react/jsx-runtime"),Ge=({sortQuery:t,setSortQuery:o,data:e})=>o?(0,T.jsxs)(_.ActionPanel.Submenu,{title:"Sort by",icon:_.Icon.ArrowUp,shortcut:_.Keyboard.Shortcut.Common.Duplicate,children:[e.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,T.jsx)(ze,{title:r,value:n,sortQuery:t??"",setSortQuery:o},n||"relevance")),e.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,T.jsx)(_.ActionPanel.Section,{title:"Most Reactions",children:e.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,T.jsx)(ze,{title:r,value:n,sortQuery:t??"",setSortQuery:o},n))})]}):(0,T.jsx)(T.Fragment,{}),ze=({title:t,value:o,sortQuery:e,setSortQuery:r})=>(0,T.jsx)(_.Action,{title:t,icon:e===o?{source:_.Icon.CheckCircle,tintColor:_.Color.Green}:_.Icon.Circle,onAction:()=>r(o)});var y=require("react/jsx-runtime");function X({issue:t,mutateList:o,mutateDetail:e,children:r,setSortQuery:n,sortQuery:a}){let{github:d}=C(),S=h();async function p(){o&&await o(),e&&await e()}async function c(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Reopening issue #${t.number}`}),await d.reopenIssue({nodeId:t.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Issue #${t.number} is now open`})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed reopening issue",message:D(u)})}}async function E(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing issue #${t.number} as completed`}),await d.closeIssue({nodeId:t.id,stateReason:"COMPLETED"}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Issue #${t.number} closed as completed`})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing issue as completed",message:D(u)})}}async function M(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing issue #${t.number} as not planned`}),await d.closeIssue({nodeId:t.id,stateReason:"NOT_PLANNED"}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Issue #${t.number} closed as not planned`})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing issue as not planned",message:D(u)})}}async function m(u){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Assigning to me"});let I=t.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await d.changeIssueAssignees({issueId:t.id,assigneeIds:[...I,u]}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Assigned to me"})}catch(I){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed assigning to me",message:D(I)})}}async function O(u){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Un-assigning from me"});let I=t.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await d.changeIssueAssignees({issueId:t.id,assigneeIds:I?.filter(g=>g!==u)}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Un-assigned from me"})}catch(I){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed un-assigning from me",message:D(I)})}}async function B(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Creating branch for issue #${t.number}`});let u=t.repository.defaultBranchRef?.target?.oid;if(!u)throw new Error("Repository default branch commit SHA is unavailable");let g=(await d.createLinkedBranch({input:{issueId:t.id,oid:u}})).createLinkedBranch?.linkedBranch?.ref?.name;await p(),g&&await(0,i.showToast)({style:i.Toast.Style.Success,title:`${g} is created`,primaryAction:{title:"Copy Branch Name",shortcut:i.Keyboard.Shortcut.Common.Copy,onAction:()=>i.Clipboard.copy(g)}})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed creating a branch",message:D(u)})}}async function z(u,I){if(await(0,i.confirmAlert)({icon:i.Icon.Trash,title:"Delete the branch",message:`${I} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:i.Alert.ActionStyle.Destructive}}))try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Deleting a branch"}),await d.deleteLinkedBranch({input:{linkedBranchId:u}}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Deleted the branch"})}catch(g){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed deleting the branch",message:D(g)})}}let Q=v(S),N=t.assignees.nodes?.some(u=>u?.isViewer),U=t.linkedBranches?.nodes?.length?t.linkedBranches.nodes[0]:null;return(0,y.jsxs)(i.ActionPanel,{title:`#${t.number} in ${t.repository.nameWithOwner}`,children:[r,(0,y.jsx)(i.Action.OpenInBrowser,{url:t.url}),(0,y.jsxs)(i.ActionPanel.Section,{children:[S?(0,y.jsx)(i.Action,{title:N?"Unassign from Me":"Assign to Me",icon:Q.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>N?O(S.id):m(S.id)}):null,(0,y.jsx)(fa,{issue:t,mutate:p}),(0,y.jsx)(Ua,{issue:t,mutate:p}),U?null:(0,y.jsx)(i.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>B()}),(0,y.jsx)(xa,{issue:t,mutate:p})]}),(0,y.jsx)(i.ActionPanel.Section,{children:t.closed?(0,y.jsx)(i.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:i.Color.Green},onAction:c}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(i.Action,{title:"Close Issue as Completed",style:i.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:i.Color.Red},onAction:E}),(0,y.jsx)(i.Action,{title:"Close Issue as Not Planned",style:i.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:i.Color.Red},onAction:M}),U?(0,y.jsx)(i.Action,{title:"Delete Issue Branch",style:i.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:i.Color.Red},onAction:()=>z(U?.id||"",U.ref?.name??"")}):null]})}),(0,y.jsxs)(i.ActionPanel.Section,{children:[(0,y.jsx)(i.Action.CopyToClipboard,{content:t.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,y.jsx)(i.Action.CopyToClipboard,{content:t.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,y.jsx)(i.Action.CopyToClipboard,{content:t.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,y.jsx)(i.Action.CopyToClipboard,{content:`[${t.title}](${t.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),U?.ref?.name?(0,y.jsx)(i.Action.CopyToClipboard,{content:U.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,y.jsxs)(i.ActionPanel.Section,{children:[(0,y.jsx)(Ge,{data:Ve,sortQuery:a,setSortQuery:n}),(0,y.jsx)(i.Action,{icon:i.Icon.ArrowClockwise,title:"Refresh",onAction:p,shortcut:i.Keyboard.Shortcut.Common.Refresh})]})]})}function fa({issue:t,mutate:o}){let{github:e}=C(),[r,n]=(0,se.useState)(!1),{data:a,isLoading:d}=(0,ie.useCachedPromise)(async p=>e.repositoryCollaboratorsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function S({id:p,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding assignee",message:c});let E=a?.repository?.issue?.assignees.nodes?.filter(M=>!!M).map(M=>M?.id)??[];await e.changeIssueAssignees({issueId:t.id,assigneeIds:[...E,p]}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added assignee",message:c})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding assignee",message:D(E)})}}return(0,y.jsx)(i.ActionPanel.Submenu,{title:"Add Assignee",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:d?(0,y.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(p=>{if(!p)return null;let c=v(p);return(0,y.jsx)(i.Action,{title:c.text,icon:c.icon,onAction:()=>S({id:p.id,text:c.text})},p.id)})})}function Ua({issue:t,mutate:o}){let{github:e}=C(),[r,n]=(0,se.useState)(!1),{data:a,isLoading:d}=(0,ie.useCachedPromise)(async p=>e.repositoryProjectsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function S({id:p,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding to project",message:c}),await e.addIssueToProject({issueId:t.id,projectId:p}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added to project",message:c})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding to project",message:D(E)})}}return(0,y.jsx)(i.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:d?(0,y.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(p=>p?(0,y.jsx)(i.Action,{title:p.title,onAction:()=>S({id:p.id,text:p.title})},p.id):null)})}function xa({issue:t,mutate:o}){let{github:e}=C(),[r,n]=(0,se.useState)(!1),{data:a,isLoading:d}=(0,ie.useCachedPromise)(async c=>e.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[t],{execute:r});async function S(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Removing milestone"}),await e.changeIssueMilestone({issueId:t.id,milestoneId:null}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing milestone",message:D(c)})}}async function p({id:c,text:E}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Setting milestone",message:E}),await e.changeIssueMilestone({issueId:t.id,milestoneId:c}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Milestone set",message:E})}catch(M){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed setting milestone",message:D(M)})}}return(0,y.jsx)(i.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:d?(0,y.jsx)(i.Action,{title:"Loading\u2026"}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(i.Action,{title:"No Milestone",onAction:()=>S()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,y.jsx)(i.Action,{title:c.title,onAction:()=>p({id:c.id,text:c.title}),autoFocus:t.milestone?.id===c.id},c.id):null)]})})}var A=require("react/jsx-runtime");function J({initialIssue:t,mutateList:o,isRoot:e=!1}){let{github:r}=C(),n=h(),{data:a,isLoading:d,mutate:S}=(0,He.useCachedPromise)(async m=>(await r.issueDetails({nodeId:m})).node,[t.id],{initialData:t}),p=`# ${a.title}`;a?.body&&(p+=`

${a.body}`);let c=ne(a),E=oe(a),M=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,A.jsx)(R.Detail,{isLoading:d,markdown:p,navigationTitle:e?void 0:`#${a.number}`,metadata:(0,A.jsxs)(R.Detail.Metadata,{children:[(0,A.jsx)(R.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,A.jsx)(R.Detail.Metadata.TagList,{title:"Status",children:(0,A.jsx)(R.Detail.Metadata.TagList.Item,{...c})}),M?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:R.Color.PrimaryText},text:M}):null,a.updatedAt?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Updated",text:(0,Qe.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,A.jsx)(R.Detail.Metadata.Label,{title:"Author",...E}),a.assignees&&a.assignees.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:G(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(m=>{if(!m)return null;let O=v(m);return(0,A.jsx)(R.Detail.Metadata.TagList.Item,{...O},m.id)})}):null,a.labels&&a.labels.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:G(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(m=>m?(0,A.jsx)(R.Detail.Metadata.TagList.Item,{text:m.name,color:m.color},m.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:G(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(m=>m?(0,A.jsx)(R.Detail.Metadata.TagList.Item,{text:m.title},m.id):null)}):null,a.milestone?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,A.jsx)(X,{issue:a,viewer:n,mutateList:o,mutateDetail:S})})}var $e=require("@raycast/utils");var ue=(0,$e.withAccessToken)(Oe);var Ye=require("@raycast/utils");var Ie=require("node:child_process");var Ke=require("node:util"),f=require("@raycast/api"),va=require("@raycast/utils");function Se(t){return[...t.userLogin?[`user:${t.userLogin}`]:[],...(t.orgLogins??[]).filter(e=>!!e).map(e=>`org:${e}`)].join(" ")}var Yr=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:f.Color.PrimaryText},shortcut:f.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:f.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:f.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:f.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:f.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:f.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:f.Color.PrimaryText}}];var ha=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Ta=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],wa=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Xr=ha[0].value,Jr=Ta[0].value,Zr=wa[0].value;var en=(0,Ke.promisify)(Ie.execFile);var Z="\x1B",We="\x07",tn=new RegExp(`${Z}][^${We}${Z}]*(?:${We}|${Z}\\\\)`,"g"),an=new RegExp(`${Z}\\[[0-9;?]*[A-Za-z]`,"g"),rn=new RegExp(`${Z}\\([0-9A-Za-z]`,"g");function Xe(){let{github:t}=C(),r=["user:@me",...h()?.organizations?.nodes?.flatMap(n=>n?.login?[`org:${n.login}`]:[])??[]].join(" ");return(0,Ye.useCachedPromise)(async n=>{let d=(await Promise.allSettled(n.split(" ").map(S=>t.searchRepositories({query:`${S} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(S=>S.status==="fulfilled"?S.value.search.nodes:[]);return[...new Map(d.map(S=>[S.id,S])).values()].sort((S,p)=>new Date(p.updatedAt).getTime()-new Date(S.updatedAt).getTime())},[r])}var b=require("react/jsx-runtime");function be({draftValues:t}){let{push:o}=(0,l.useNavigation)(),{data:e}=Xe(),{github:r}=C(),{openInBrowserAfterCreate:n}=(0,l.getPreferenceValues)(),{handleSubmit:a,itemProps:d,values:S,setValue:p,reset:c,focus:E}=(0,j.useForm)({async onSubmit(u){let I=await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Creating issue"});try{let F=(await r.createIssue({repositoryId:u.repository,title:u.title,body:u.description,assigneeIds:u.assignees,labelIds:u.labels,milestoneId:u.milestone||null,issueTypeId:u.issueType||null}))?.createIssue?.issue;if(F&&(await Promise.all(u.projects.map(rt=>r.addIssueToProject({issueId:F.id,projectId:rt}))),I.style=l.Toast.Style.Success,I.title="Created issue",I.primaryAction={title:"Open Issue",shortcut:l.Keyboard.Shortcut.Common.OpenWith,onAction:()=>o((0,b.jsx)(J,{initialIssue:F}))},I.secondaryAction={title:"Copy URL",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(F.url)},n))try{await(0,l.open)(F.url)}catch{}c({title:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:"",issueType:""}),E("repository")}catch(g){I.style=l.Toast.Style.Failure,I.title="Failed creating issue",I.message=D(g)}},initialValues:{repository:t?.repository??"",title:t?.title??"",description:t?.description??"",reviewers:t?.reviewers??[],assignees:t?.assignees??[],labels:t?.labels??[],projects:t?.projects??[],milestone:t?.milestone??"",issueType:t?.issueType??""},validation:{repository:j.FormValidation.Required,title:j.FormValidation.Required}}),{data:M}=(0,j.useCachedPromise)(u=>{let I=e?.find(g=>g.id===u);return I?r.dataForRepository({owner:I.owner.login,name:I.name}):Promise.resolve(null)},[S.repository],{execute:!!S.repository}),m=M?.repository?.collaborators?.nodes,O=M?.repository?.labels?.nodes,B=M?.repository?.projectsV2?.nodes??[],z=M?.repository?.owner?.__typename==="Organization"?M.repository.owner.projectsV2?.nodes??[]:[],Q=[...B,...z].filter((u,I,g)=>u?g.findIndex(F=>F?.id===u.id)===I:!1),N=M?.repository?.milestones?.nodes,U=M?.repository?.issueTypes?.nodes?.filter(u=>u&&u.isEnabled);return(0,Je.useEffect)(()=>{p("description",""),p("assignees",[]),p("labels",[]),p("projects",[]),p("milestone",""),p("issueType","")},[S.repository]),(0,b.jsxs)(l.Form,{actions:(0,b.jsx)(l.ActionPanel,{children:(0,b.jsx)(l.Action.SubmitForm,{onSubmit:a,title:"Create Issue"})}),enableDrafts:!0,children:[(0,b.jsx)(l.Form.Dropdown,{...d.repository,title:"Repository",storeValue:!0,children:e?.map(u=>(0,b.jsx)(l.Form.Dropdown.Item,{title:u.nameWithOwner,value:u.id,icon:{source:u.owner.avatarUrl,mask:l.Image.Mask.Circle}},u.id))}),(0,b.jsx)(l.Form.Separator,{}),(0,b.jsx)(l.Form.TextField,{...d.title,title:"Title",placeholder:"Issue title"}),(0,b.jsx)(l.Form.TextArea,{...d.description,placeholder:"Issue description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,b.jsx)(l.Form.TagPicker,{...d.assignees,title:"Assignees",children:m?.map(u=>{if(!u)return null;let I=v(u);return(0,b.jsx)(l.Form.TagPicker.Item,{icon:I.icon,title:I.text,value:u.id},u.id)})}),(0,b.jsx)(l.Form.TagPicker,{...d.labels,title:"Labels",children:O?.map(u=>u?(0,b.jsx)(l.Form.TagPicker.Item,{title:u.name,value:u.id,icon:{source:l.Icon.Dot,tintColor:u.color}},u.id):null)}),(0,b.jsx)(l.Form.TagPicker,{...d.projects,title:"Projects",children:Q?.map(u=>u?(0,b.jsx)(l.Form.TagPicker.Item,{title:u.title,value:u.id},u.id):null)}),(0,b.jsxs)(l.Form.Dropdown,{...d.issueType,title:"Issue Type",children:[(0,b.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),U?.map(u=>u?(0,b.jsx)(l.Form.Dropdown.Item,{icon:{source:l.Icon.Dot,tintColor:u.color},title:u.name,value:u.id},u.id):null)]}),(0,b.jsxs)(l.Form.Dropdown,{...d.milestone,title:"Milestone",children:[(0,b.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),N?.map(u=>u?(0,b.jsx)(l.Form.Dropdown.Item,{title:u.title,value:u.id},u.id):null)]})]})}var gn=ue(be);var ee=require("react/jsx-runtime");function ge(){return(0,ee.jsx)(H.List.EmptyView,{title:"No issues found",actions:(0,ee.jsx)(H.ActionPanel,{children:(0,ee.jsx)(H.Action.Push,{title:"Create Issue",target:(0,ee.jsx)(be,{})})})})}var q=require("@raycast/api"),Ze=require("date-fns");var te=require("react/jsx-runtime");function Me({issue:t,viewer:o,mutateList:e,sortQuery:r,setSortQuery:n}){let a=new Date(t.updatedAt),d=oe(t),S=ne(t),p=[{date:a,tooltip:`Updated: ${(0,Ze.format)(a,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:d.icon,tooltip:`Author: ${d.text}`}];t.comments.totalCount>0&&p.unshift({text:`${t.comments.totalCount}`,icon:q.Icon.Bubble}),t.linkedBranches?.nodes?.length&&p.unshift({icon:{source:"branch.svg",tintColor:q.Color.SecondaryText},tooltip:t.linkedBranches.nodes[0]?.ref?.name});let c=[`${t.number}`];return t.author?.login&&c.push(t.author.login),(0,te.jsx)(q.List.Item,{title:t.title,subtitle:{value:`#${t.number}`,tooltip:`Repository: ${t.repository.nameWithOwner}`},icon:{value:S.icon,tooltip:`Status: ${S.text}`},keywords:c,accessories:p,actions:(0,te.jsx)(X,{issue:t,mutateList:e,viewer:o,sortQuery:r,setSortQuery:n,children:(0,te.jsx)(q.Action.Push,{title:"Show Details",icon:q.Icon.Sidebar,target:(0,te.jsx)(J,{initialIssue:t,viewer:o,mutateList:e})})})},t.id)}var V=require("@raycast/api"),Oa=Pe(require("react")),tt=require("react/jsx-runtime");function Ba(t){let o=t.min||1,e=t.max||100,r=t.default||10,a=(0,V.getPreferenceValues)()[t.name]||"",d=Number(a);return isNaN(d)||d<o||d>e?r:d}function et(){return Math.min(Ba({name:"numberOfResults",default:50}),25)}var P=require("@raycast/api");var w=require("react/jsx-runtime");function me(t){let o=h(),e=o?.organizations?.nodes?.filter(a=>a!=null)??[],r=e.map(a=>a.login),n=e.length>1;return(0,w.jsxs)(P.List.Dropdown,{tooltip:"Filter Repositories",onChange:t.onFilterChange,storeValue:!0,children:[(0,w.jsxs)(P.List.Dropdown.Section,{children:[(0,w.jsx)(P.List.Dropdown.Item,{title:"All Repositories",icon:P.Icon.List,value:""}),o&&e.length>0?(0,w.jsx)(P.List.Dropdown.Item,{title:"My Repositories",icon:P.Icon.Person,value:Se({userLogin:o.login,orgLogins:r})}):null,n?(0,w.jsx)(P.List.Dropdown.Item,{title:"My Organizations",icon:P.Icon.Building,value:Se({orgLogins:r})}):null]}),(0,w.jsxs)(P.List.Dropdown.Section,{children:[o?(0,w.jsx)(P.List.Dropdown.Item,{icon:{source:o.avatarUrl??P.Icon.PersonCircle,mask:P.Image.Mask.Circle},title:o.login,value:`user:${o.login}`}):null,e.map(a=>(0,w.jsx)(P.List.Dropdown.Item,{icon:{source:a.avatarUrl??P.Icon.PersonCircle,mask:P.Image.Mask.Circle},title:a.login,value:`org:${a.login}`},a.login))]})]})}var k=require("react/jsx-runtime");function La(){let{github:t}=C(),o=h(),{defaultSearchTerms:e}=(0,ae.getPreferenceValues)(),[r,n]=(0,Re.useState)((0,at.trim)(e)+" "),[a,d]=(0,pe.useCachedState)("sort-query",Ne,{cacheNamespace:"github-search-issue"}),[S,p]=(0,Re.useState)(null),{data:c,isLoading:E,mutate:M,pagination:m}=(0,pe.useCachedPromise)((B,z,Q)=>async({cursor:N})=>{if(!N){let u=Fe(`${z??""} ${B}`);if(u)try{let I=await t.issueByNumber(u);if(I.repository?.issue)return{data:[I.repository.issue],hasMore:!1}}catch{}}let U=await t.searchIssues({numberOfItems:et(),query:`is:issue archived:false ${Q} ${z??""} ${je(B)}`,after:N});return{data:qe(U.search.nodes),hasMore:U.search.pageInfo.hasNextPage,cursor:U.search.pageInfo.endCursor??void 0}},[r,S,a],{keepPreviousData:!0}),O=Le(c??[]);return(0,k.jsxs)(ae.List,{isLoading:E,searchBarPlaceholder:"Search issues, or owner/repo#123",searchBarAccessory:(0,k.jsx)(me,{onFilterChange:p}),searchText:r,onSearchTextChange:n,throttle:!0,pagination:m,children:[c?(0,k.jsx)(ae.List.Section,{title:r?"Search Results":"Created Recently",subtitle:G(O.length,"issue",{withNumber:!0}),children:O.map(B=>(0,k.jsx)(Me,{issue:B,viewer:o,mutateList:M,sortQuery:a,setSortQuery:d},B.id))}):null,(0,k.jsx)(ge,{})]})}var qa=ue(La);
