"use strict";var h=Object.create;var y=Object.defineProperty;var B=Object.getOwnPropertyDescriptor;var w=Object.getOwnPropertyNames;var O=Object.getPrototypeOf,q=Object.prototype.hasOwnProperty;var V=(n,o)=>{for(var e in o)y(n,e,{get:o[e],enumerable:!0})},g=(n,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let t of w(o))!q.call(n,t)&&t!==e&&y(n,t,{get:()=>o[t],enumerable:!(a=B(o,t))||a.enumerable});return n};var L=(n,o,e)=>(e=n!=null?h(O(n)):{},g(o||!n||!n.__esModule?y(e,"default",{value:n,enumerable:!0}):e,n)),N=n=>g(y({},"__esModule",{value:!0}),n);var tt={};V(tt,{confirmation:()=>et,default:()=>Xe});module.exports=N(tt);var D=require("@octokit/rest"),_=require("@raycast/api"),U=require("@raycast/utils"),x=require("graphql-request");var i=L(require("graphql-tag")),s=i.default`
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
`,j=i.default`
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
  ${s}
`,u=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,p=i.default`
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
  ${u}
`,l=i.default`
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
  ${p}
  ${s}
  ${u}
`,F=i.default`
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
  ${p}
  ${s}
  ${u}
`,m=i.default`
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
`,R=i.default`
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
`,A=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,k=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,P=i.default`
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
  ${p}
  ${k}
`,c=i.default`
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
  ${s}
  ${p}
  ${u}
`,z=i.default`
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
  ${s}
  ${p}
  ${u}
`,G=i.default`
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
`,E=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,S=i.default`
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
`,H=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Q=i.default`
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
`,$=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,W=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,K=i.default`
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
  ${j}
`,Y=i.default`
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
`,Z=i.default`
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
  ${u}
`,J=i.default`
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
`,X=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${F}
`,ee=i.default`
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
  ${l}
`,te=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${l}
`,ae=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,re=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,ne=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,oe=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ie=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ue=i.default`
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
  ${l}
`,se=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${m}
`,pe=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${R}
`,le=i.default`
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
  ${m}
  ${R}
`,ye=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${A}
`,ce=i.default`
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
  ${A}
`,Se=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,de=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${P}
`,Ie=i.default`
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
  ${c}
`,be=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${z}
`,Me=i.default`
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
  ${u}
`,ge=i.default`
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
`,me=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${G}
`,Re=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ae=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Pe=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ee=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Ce=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,De=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,_e=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Ue=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,xe=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,fe=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ve=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Te=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,he=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Be=i.default`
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
`,we=i.default`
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
  ${c}
`,Oe=i.default`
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
  ${S}
`,qe=i.default`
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
  ${S}
`,Ve=i.default`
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
`,Le=i.default`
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
`,Ne=i.default`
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
  ${E}
  ${u}
`,je=i.default`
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
  ${E}
`,Fe=i.default`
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
  ${l}
`,ke=i.default`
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
  ${H}
`,ze=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ge=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,He=i.default`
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
  ${S}
`,Qe=i.default`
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
  ${u}
  ${P}
`,$e=i.default`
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
  ${u}
`,We=i.default`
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
`,Ke=i.default`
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
  ${c}
  ${l}
`,Ye=(n,o,e,a)=>n();function C(n,o=Ye){return{createLinkedBranch(e,a,t){return o(r=>n.request({document:Q,variables:e,requestHeaders:{...a,...r},signal:t}),"createLinkedBranch","mutation",e)},createRef(e,a,t){return o(r=>n.request({document:$,variables:e,requestHeaders:{...a,...r},signal:t}),"createRef","mutation",e)},deleteLinkedBranch(e,a,t){return o(r=>n.request({document:W,variables:e,requestHeaders:{...a,...r},signal:t}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,a,t){return o(r=>n.request({document:K,variables:e,requestHeaders:{...a,...r},signal:t}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,a,t){return o(r=>n.request({document:Y,variables:e,requestHeaders:{...a,...r},signal:t}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,a,t){return o(r=>n.request({document:Z,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,a,t){return o(r=>n.request({document:J,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryProjectsForIssues","query",e)},issueDetails(e,a,t){return o(r=>n.request({document:X,variables:e,requestHeaders:{...a,...r},signal:t}),"issueDetails","query",e)},searchIssues(e,a,t){return o(r=>n.request({document:ee,variables:e,requestHeaders:{...a,...r},signal:t}),"searchIssues","query",e)},issueByNumber(e,a,t){return o(r=>n.request({document:te,variables:e,requestHeaders:{...a,...r},signal:t}),"issueByNumber","query",e)},closeIssue(e,a,t){return o(r=>n.request({document:ae,variables:e,requestHeaders:{...a,...r},signal:t}),"closeIssue","mutation",e)},reopenIssue(e,a,t){return o(r=>n.request({document:re,variables:e,requestHeaders:{...a,...r},signal:t}),"reopenIssue","mutation",e)},changeIssueAssignees(e,a,t){return o(r=>n.request({document:ne,variables:e,requestHeaders:{...a,...r},signal:t}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,a,t){return o(r=>n.request({document:oe,variables:e,requestHeaders:{...a,...r},signal:t}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,a,t){return o(r=>n.request({document:ie,variables:e,requestHeaders:{...a,...r},signal:t}),"addIssueToProject","mutation",e)},createIssue(e,a,t){return o(r=>n.request({document:ue,variables:e,requestHeaders:{...a,...r},signal:t}),"createIssue","mutation",e)},searchIssueMentions(e,a,t){return o(r=>n.request({document:se,variables:e,requestHeaders:{...a,...r},signal:t}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,a,t){return o(r=>n.request({document:pe,variables:e,requestHeaders:{...a,...r},signal:t}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,a,t){return o(r=>n.request({document:le,variables:e,requestHeaders:{...a,...r},signal:t}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,a,t){return o(r=>n.request({document:ye,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,a,t){return o(r=>n.request({document:ce,variables:e,requestHeaders:{...a,...r},signal:t}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,a,t){return o(r=>n.request({document:Se,variables:e,requestHeaders:{...a,...r},signal:t}),"changeProjectStatus","mutation",e)},projectDetails(e,a,t){return o(r=>n.request({document:de,variables:e,requestHeaders:{...a,...r},signal:t}),"projectDetails","query",e)},searchPullRequests(e,a,t){return o(r=>n.request({document:Ie,variables:e,requestHeaders:{...a,...r},signal:t}),"searchPullRequests","query",e)},pullRequestDetails(e,a,t){return o(r=>n.request({document:be,variables:e,requestHeaders:{...a,...r},signal:t}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,a,t){return o(r=>n.request({document:Me,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,a,t){return o(r=>n.request({document:ge,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,a,t){return o(r=>n.request({document:me,variables:e,requestHeaders:{...a,...r},signal:t}),"pullRequestCommits","query",e)},closePullRequest(e,a,t){return o(r=>n.request({document:Re,variables:e,requestHeaders:{...a,...r},signal:t}),"closePullRequest","mutation",e)},reopenPullRequest(e,a,t){return o(r=>n.request({document:Ae,variables:e,requestHeaders:{...a,...r},signal:t}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,a,t){return o(r=>n.request({document:Pe,variables:e,requestHeaders:{...a,...r},signal:t}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,a,t){return o(r=>n.request({document:Ee,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,a,t){return o(r=>n.request({document:Ce,variables:e,requestHeaders:{...a,...r},signal:t}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,a,t){return o(r=>n.request({document:De,variables:e,requestHeaders:{...a,...r},signal:t}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,a,t){return o(r=>n.request({document:_e,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestToProject","mutation",e)},requestReview(e,a,t){return o(r=>n.request({document:Ue,variables:e,requestHeaders:{...a,...r},signal:t}),"requestReview","mutation",e)},mergePullRequest(e,a,t){return o(r=>n.request({document:xe,variables:e,requestHeaders:{...a,...r},signal:t}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,a,t){return o(r=>n.request({document:fe,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,a,t){return o(r=>n.request({document:ve,variables:e,requestHeaders:{...a,...r},signal:t}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,a,t){return o(r=>n.request({document:Te,variables:e,requestHeaders:{...a,...r},signal:t}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,a,t){return o(r=>n.request({document:he,variables:e,requestHeaders:{...a,...r},signal:t}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,a,t){return o(r=>n.request({document:Be,variables:e,requestHeaders:{...a,...r},signal:t}),"createPullRequest","mutation",e)},initPullRequest(e,a,t){return o(r=>n.request({document:we,variables:e,requestHeaders:{...a,...r},signal:t}),"initPullRequest","mutation",e)},searchRepositories(e,a,t){return o(r=>n.request({document:Oe,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositories","query",e)},myLatestRepositories(e,a,t){return o(r=>n.request({document:qe,variables:e,requestHeaders:{...a,...r},signal:t}),"myLatestRepositories","query",e)},milestonesForRepository(e,a,t){return o(r=>n.request({document:Ve,variables:e,requestHeaders:{...a,...r},signal:t}),"milestonesForRepository","query",e)},commentsForPullRequest(e,a,t){return o(r=>n.request({document:Le,variables:e,requestHeaders:{...a,...r},signal:t}),"commentsForPullRequest","query",e)},dataForRepository(e,a,t){return o(r=>n.request({document:Ne,variables:e,requestHeaders:{...a,...r},signal:t}),"dataForRepository","query",e)},searchRepositoryBranches(e,a,t){return o(r=>n.request({document:je,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositoryBranches","query",e)},repositoryIssues(e,a,t){return o(r=>n.request({document:Fe,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryIssues","query",e)},repositoryReleases(e,a,t){return o(r=>n.request({document:ke,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryReleases","query",e)},addStar(e,a,t){return o(r=>n.request({document:ze,variables:e,requestHeaders:{...a,...r},signal:t}),"addStar","mutation",e)},removeStar(e,a,t){return o(r=>n.request({document:Ge,variables:e,requestHeaders:{...a,...r},signal:t}),"removeStar","mutation",e)},myStarredRepositories(e,a,t){return o(r=>n.request({document:He,variables:e,requestHeaders:{...a,...r},signal:t}),"myStarredRepositories","query",e)},getViewer(e,a,t){return o(r=>n.request({document:Qe,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewer","query",e)},getViewerStats(e,a,t){return o(r=>n.request({document:$e,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewerStats","query",e)},getViewerStatsDetails(e,a,t){return o(r=>n.request({document:We,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewerStatsDetails","query",e)},widgetItem(e,a,t){return o(r=>n.request({document:Ke,variables:e,requestHeaders:{...a,...r},signal:t}),"widgetItem","query",e)}}}var d=null,I=null,f=null,Ze=(0,_.getPreferenceValues)();function Je({token:n,type:o}){let e=o==="personal"?`token ${n}`:`bearer ${n}`;f=n,d=C(new x.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),I=new D.Octokit({auth:n})}var v=U.OAuthService.github({personalAccessToken:Ze.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Je});function b(){if(!d||!I)throw new Error("GitHub clients not initialized");return{github:d,octokit:I,token:f}}var T=require("@raycast/utils");var M=(0,T.withAccessToken)(v);var Xe=M(async({pullRequestId:n,mergeMethod:o})=>{let{github:e}=b();return e.enablePullRequestAutoMerge({nodeId:n,mergeMethod:o})}),et=M(async({pullRequestId:n,mergeMethod:o})=>{let{github:e}=b(),{node:a}=await e.pullRequestDetails({nodeId:n}),t=a;return{message:"Are you sure you want to enable auto-merge?",info:[{name:"PR",value:`${t.repository.nameWithOwner}: ${t.title} #${t.number}`},...o?[{name:"Method",value:o}]:[]]}});0&&(module.exports={confirmation});
