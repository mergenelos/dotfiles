"use strict";var ve=Object.create;var L=Object.defineProperty;var Te=Object.getOwnPropertyDescriptor;var he=Object.getOwnPropertyNames;var we=Object.getPrototypeOf,Be=Object.prototype.hasOwnProperty;var Oe=(n,o)=>{for(var e in o)L(n,e,{get:o[e],enumerable:!0})},Z=(n,o,e,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of he(o))!Be.call(n,a)&&a!==e&&L(n,a,{get:()=>o[a],enumerable:!(t=Te(o,a))||t.enumerable});return n};var qe=(n,o,e)=>(e=n!=null?ve(we(n)):{},Z(o||!n||!n.__esModule?L(e,"default",{value:n,enumerable:!0}):e,n)),Ve=n=>Z(L({},"__esModule",{value:!0}),n);var ia={};Oe(ia,{default:()=>oa});module.exports=Ve(ia);var s=require("@raycast/api"),D=require("@raycast/utils"),g=require("react");var ne=require("@octokit/rest"),oe=require("@raycast/api"),ie=require("@raycast/utils"),se=require("graphql-request");var i=qe(require("graphql-tag")),w=i.default`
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
`,Le=i.default`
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
  ${w}
`,R=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,B=i.default`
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
  ${R}
`,O=i.default`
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
  ${B}
  ${w}
  ${R}
`,Ne=i.default`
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
  ${B}
  ${w}
  ${R}
`,X=i.default`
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
`,J=i.default`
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
`,ee=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Fe=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,te=i.default`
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
  ${B}
  ${Fe}
`,k=i.default`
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
  ${w}
  ${B}
  ${R}
`,je=i.default`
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
  ${w}
  ${B}
  ${R}
`,ke=i.default`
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
`,ae=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,z=i.default`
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
`,ze=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ge=i.default`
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
`,He=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Qe=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,$e=i.default`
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
  ${Le}
`,We=i.default`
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
`,Ke=i.default`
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
  ${R}
`,Ye=i.default`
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
`,Ze=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ne}
`,Xe=i.default`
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
  ${O}
`,Je=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${O}
`,et=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,tt=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,at=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,rt=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,nt=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ot=i.default`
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
  ${O}
`,it=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${X}
`,st=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${J}
`,ut=i.default`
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
  ${X}
  ${J}
`,pt=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${ee}
`,lt=i.default`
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
  ${ee}
`,yt=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,ct=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${te}
`,St=i.default`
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
  ${k}
`,dt=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${je}
`,bt=i.default`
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
  ${R}
`,It=i.default`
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
`,gt=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${ke}
`,Mt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,mt=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Rt=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,At=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Pt=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Et=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Ct=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,_t=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Dt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Ut=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ft=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,xt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,vt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Tt=i.default`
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
`,ht=i.default`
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
  ${k}
`,wt=i.default`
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
  ${z}
`,Bt=i.default`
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
  ${z}
`,Ot=i.default`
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
`,qt=i.default`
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
`,Vt=i.default`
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
  ${ae}
  ${R}
`,Lt=i.default`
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
  ${ae}
`,Nt=i.default`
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
  ${O}
`,Ft=i.default`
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
  ${ze}
`,jt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,kt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,zt=i.default`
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
  ${z}
`,Gt=i.default`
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
  ${R}
  ${te}
`,Ht=i.default`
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
  ${R}
`,Qt=i.default`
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
`,$t=i.default`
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
  ${k}
  ${O}
`,Wt=(n,o,e,t)=>n();function re(n,o=Wt){return{createLinkedBranch(e,t,a){return o(r=>n.request({document:Ge,variables:e,requestHeaders:{...t,...r},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return o(r=>n.request({document:He,variables:e,requestHeaders:{...t,...r},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return o(r=>n.request({document:Qe,variables:e,requestHeaders:{...t,...r},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return o(r=>n.request({document:$e,variables:e,requestHeaders:{...t,...r},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return o(r=>n.request({document:We,variables:e,requestHeaders:{...t,...r},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return o(r=>n.request({document:Ke,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return o(r=>n.request({document:Ye,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return o(r=>n.request({document:Ze,variables:e,requestHeaders:{...t,...r},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return o(r=>n.request({document:Xe,variables:e,requestHeaders:{...t,...r},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return o(r=>n.request({document:Je,variables:e,requestHeaders:{...t,...r},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return o(r=>n.request({document:et,variables:e,requestHeaders:{...t,...r},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return o(r=>n.request({document:tt,variables:e,requestHeaders:{...t,...r},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return o(r=>n.request({document:at,variables:e,requestHeaders:{...t,...r},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return o(r=>n.request({document:rt,variables:e,requestHeaders:{...t,...r},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return o(r=>n.request({document:nt,variables:e,requestHeaders:{...t,...r},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return o(r=>n.request({document:ot,variables:e,requestHeaders:{...t,...r},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return o(r=>n.request({document:it,variables:e,requestHeaders:{...t,...r},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return o(r=>n.request({document:st,variables:e,requestHeaders:{...t,...r},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return o(r=>n.request({document:ut,variables:e,requestHeaders:{...t,...r},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return o(r=>n.request({document:pt,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return o(r=>n.request({document:lt,variables:e,requestHeaders:{...t,...r},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return o(r=>n.request({document:yt,variables:e,requestHeaders:{...t,...r},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return o(r=>n.request({document:ct,variables:e,requestHeaders:{...t,...r},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return o(r=>n.request({document:St,variables:e,requestHeaders:{...t,...r},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return o(r=>n.request({document:dt,variables:e,requestHeaders:{...t,...r},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return o(r=>n.request({document:bt,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return o(r=>n.request({document:It,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return o(r=>n.request({document:gt,variables:e,requestHeaders:{...t,...r},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return o(r=>n.request({document:Mt,variables:e,requestHeaders:{...t,...r},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return o(r=>n.request({document:mt,variables:e,requestHeaders:{...t,...r},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return o(r=>n.request({document:Rt,variables:e,requestHeaders:{...t,...r},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return o(r=>n.request({document:At,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return o(r=>n.request({document:Pt,variables:e,requestHeaders:{...t,...r},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return o(r=>n.request({document:Et,variables:e,requestHeaders:{...t,...r},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return o(r=>n.request({document:Ct,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return o(r=>n.request({document:_t,variables:e,requestHeaders:{...t,...r},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return o(r=>n.request({document:Dt,variables:e,requestHeaders:{...t,...r},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return o(r=>n.request({document:Ut,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return o(r=>n.request({document:ft,variables:e,requestHeaders:{...t,...r},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return o(r=>n.request({document:xt,variables:e,requestHeaders:{...t,...r},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return o(r=>n.request({document:vt,variables:e,requestHeaders:{...t,...r},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return o(r=>n.request({document:Tt,variables:e,requestHeaders:{...t,...r},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return o(r=>n.request({document:ht,variables:e,requestHeaders:{...t,...r},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return o(r=>n.request({document:wt,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return o(r=>n.request({document:Bt,variables:e,requestHeaders:{...t,...r},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return o(r=>n.request({document:Ot,variables:e,requestHeaders:{...t,...r},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return o(r=>n.request({document:qt,variables:e,requestHeaders:{...t,...r},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return o(r=>n.request({document:Vt,variables:e,requestHeaders:{...t,...r},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return o(r=>n.request({document:Lt,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return o(r=>n.request({document:Nt,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return o(r=>n.request({document:Ft,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return o(r=>n.request({document:jt,variables:e,requestHeaders:{...t,...r},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return o(r=>n.request({document:kt,variables:e,requestHeaders:{...t,...r},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return o(r=>n.request({document:zt,variables:e,requestHeaders:{...t,...r},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return o(r=>n.request({document:Gt,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return o(r=>n.request({document:Ht,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return o(r=>n.request({document:Qt,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewerStatsDetails","query",e)},widgetItem(e,t,a){return o(r=>n.request({document:$t,variables:e,requestHeaders:{...t,...r},signal:a}),"widgetItem","query",e)}}}var G=null,H=null,ue=null,Kt=(0,oe.getPreferenceValues)();function Yt({token:n,type:o}){let e=o==="personal"?`token ${n}`:`bearer ${n}`;ue=n,G=re(new se.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),H=new ne.Octokit({auth:n})}var pe=ie.OAuthService.github({personalAccessToken:Kt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Yt});function A(){if(!G||!H)throw new Error("GitHub clients not initialized");return{github:G,octokit:H,token:ue}}var C=require("@raycast/api");var de=require("@raycast/utils");var Q=require("node:child_process");var ye=require("node:util"),d=require("@raycast/api"),Zt=require("@raycast/utils");function N(n){return n?.response?.errors?n.response.errors[0].message:n instanceof Error?n.message:String(n)}var ma=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:d.Color.PrimaryText},shortcut:d.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:d.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:d.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:d.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:d.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:d.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:d.Color.PrimaryText}}];var Xt=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Jt=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],ea=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Ra=Xt[0].value,Aa=Jt[0].value,Pa=ea[0].value;var Ea=(0,ye.promisify)(Q.execFile);var q="\x1B",le="\x07",Ca=new RegExp(`${q}][^${le}${q}]*(?:${le}|${q}\\\\)`,"g"),_a=new RegExp(`${q}\\[[0-9;?]*[A-Za-z]`,"g"),Da=new RegExp(`${q}\\([0-9A-Za-z]`,"g");var ce=require("@raycast/utils");function Se(){let{github:n}=A(),{data:o}=(0,ce.useCachedPromise)(async()=>(await n.getViewer()).viewer);return o}function be(){let{github:n}=A(),t=["user:@me",...Se()?.organizations?.nodes?.flatMap(a=>a?.login?[`org:${a.login}`]:[])??[]].join(" ");return(0,de.useCachedPromise)(async a=>{let y=(await Promise.allSettled(a.split(" ").map(u=>n.searchRepositories({query:`${u} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(u=>u.status==="fulfilled"?u.value.search.nodes:[]);return[...new Map(y.map(u=>[u.id,u])).values()].sort((u,I)=>new Date(I.updatedAt).getTime()-new Date(u.updatedAt).getTime())},[t])}var v=require("react/jsx-runtime");function $({setSelectedRepository:n,withAllRepositories:o=!0}){let{data:e}=be();return(0,v.jsxs)(C.List.Dropdown,{tooltip:"Select Repository",storeValue:!0,onChange:n,children:[o?(0,v.jsx)(C.List.Dropdown.Item,{value:"",title:"All Repositories",icon:C.Icon.List}):null,e&&e.length>0?(0,v.jsx)(C.List.Dropdown.Section,{children:e.map(t=>(0,v.jsx)(C.List.Dropdown.Item,{title:t.nameWithOwner,value:t.nameWithOwner,icon:{source:t.owner.avatarUrl,mask:C.Image.Mask.Circle}},t.id))}):null]})}function Ie(n,o,e,t){let a=e.trim().toLowerCase(),r=a?n.filter(I=>I.toLowerCase().includes(a)):n,y=a?[...o??[],...r]:r,u=[...new Set(y)];return t&&!u.includes(t)?[t,...u]:u}var ge=require("@raycast/utils");var Me=(0,ge.withAccessToken)(pe);var W=require("@raycast/utils");var me=100,ta=3;function Re(n){let{octokit:o}=A(),[e,t]=(n??"").split("/");return(0,W.useCachedPromise)(async(a,r)=>{let u=(async()=>{let P=[];for(let T=1;T<=ta;T++){let{data:E}=await o.repos.listBranches({owner:a,repo:r,per_page:me,page:T});if(P.push(...E.map(U=>U.name)),E.length<me)break}return P})().catch(P=>{if(P.status===409)return[];throw P}),[{data:I},M]=await Promise.all([o.repos.get({owner:a,repo:r}),u]),c=I.default_branch;return{branches:[c,...M.filter(P=>P!==c)],defaultBranch:c}},[e,t],{execute:!!(e&&t)})}function Ae(n,o){let{github:e}=A(),[t,a]=(n??"").split("/"),r=o.trim();return(0,W.useCachedPromise)(async(y,u,I)=>((await e.searchRepositoryBranches({owner:y,name:u,query:I})).repository?.refs?.nodes??[]).flatMap(c=>c?.name?[c.name]:[]),[t,a,r],{execute:!!(t&&a&&r)})}var p=require("react/jsx-runtime"),aa=30;function ra(n){if(!n)return"v1.0.0";let o=n.match(/^v?(\d+)\.(\d+)\.(\d+)$/);if(!o)return"";let[,e,t,a]=o;return`${n.startsWith("v")?"v":""}${e}.${t}.${Number(a)+1}`}function na(){let{octokit:n}=A(),[o,e]=(0,g.useState)(null),{data:t,isLoading:a,mutate:r}=(0,D.useCachedPromise)(async u=>{if(!u)return[];let[I,M]=u.split("/"),{data:c}=await n.repos.listReleases({owner:I,repo:M,per_page:aa});return c},[o],{execute:!!o}),y=t??[];return(0,p.jsxs)(s.List,{isLoading:a,navigationTitle:"Create Release",searchBarPlaceholder:"Filter releases by tag or name",searchBarAccessory:(0,p.jsx)($,{setSelectedRepository:e,withAllRepositories:!1}),children:[o?(0,p.jsx)(s.List.Item,{title:"Create Release",subtitle:o,icon:s.Icon.Plus,actions:(0,p.jsxs)(s.ActionPanel,{children:[(0,p.jsx)(s.Action.Push,{title:"Create Release",icon:s.Icon.Plus,target:(0,p.jsx)(Pe,{repository:o,onCreated:r})}),(0,p.jsx)(s.Action.OpenInBrowser,{title:"Open Releases in Browser",url:`https://github.com/${o}/releases`}),(0,p.jsx)(s.Action,{title:"Refresh Releases",icon:s.Icon.ArrowClockwise,shortcut:s.Keyboard.Shortcut.Common.Refresh,onAction:()=>r()})]})}):null,o?y.map(u=>(0,p.jsx)(s.List.Item,{title:u.name||u.tag_name,subtitle:u.draft?"Draft":u.prerelease?"Pre-release":void 0,icon:u.draft?s.Icon.Circle:s.Icon.CheckCircle,accessories:[{tag:u.tag_name},{date:new Date(u.published_at??u.created_at),tooltip:u.published_at?`Published at: ${new Date(u.published_at).toLocaleString()}`:`Created at: ${new Date(u.created_at).toLocaleString()}`}],actions:(0,p.jsxs)(s.ActionPanel,{children:[(0,p.jsx)(s.Action.Push,{title:"Create Release",icon:s.Icon.Plus,target:(0,p.jsx)(Pe,{repository:o,onCreated:r})}),(0,p.jsx)(s.Action.OpenInBrowser,{url:u.html_url}),(0,p.jsx)(s.Action.CopyToClipboard,{title:"Copy Release URL",content:u.html_url,shortcut:{macOS:{modifiers:["cmd","shift"],key:"c"},Windows:{modifiers:["ctrl","shift"],key:"c"}}}),(0,p.jsx)(s.Action,{title:"Refresh Releases",icon:s.Icon.ArrowClockwise,shortcut:s.Keyboard.Shortcut.Common.Refresh,onAction:()=>r()})]})},u.id)):null,o?null:(0,p.jsx)(s.List.EmptyView,{title:"Select a Repository",description:"Choose a repository from the dropdown to see its releases.",icon:s.Icon.Tag})]})}function Pe({repository:n,onCreated:o}){let{octokit:e}=A(),[t,a]=n.split("/"),[r,y]=(0,g.useState)(!1),[u,I]=(0,g.useState)(""),{data:M,isLoading:c}=Re(n),{data:P,isLoading:T}=Ae(n,u),{data:E,isLoading:U}=(0,D.useCachedPromise)(async(l,_)=>{let{data:b}=await e.repos.listReleases({owner:l,repo:_,per_page:1});return b[0]??null},[t,a]),h=U?"":ra(E?.tag_name??""),{handleSubmit:Ee,itemProps:f,values:x,setValue:m}=(0,D.useForm)({async onSubmit(l){let _=l.notes.trim(),b=await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Creating release"});try{let{data:S}=await e.repos.createRelease({owner:t,repo:a,tag_name:l.tag.trim(),target_commitish:l.target,name:l.title.trim()||void 0,body:_||void 0,generate_release_notes:!_,draft:l.draft,prerelease:l.prerelease});b.style=s.Toast.Style.Success,b.title=`Created release ${S.tag_name}`,b.primaryAction={title:"Open Release in Browser",shortcut:s.Keyboard.Shortcut.Common.OpenWith,onAction:()=>(0,s.open)(S.html_url)},b.secondaryAction={title:"Copy Release URL",shortcut:s.Keyboard.Shortcut.Common.Copy,onAction:()=>s.Clipboard.copy(S.html_url)},o?.(),await(0,s.popToRoot)()}catch(S){b.style=s.Toast.Style.Failure,b.title="Failed creating release",b.message=N(S)}},initialValues:{tag:"",title:"",target:"",draft:!1,prerelease:!1,notes:""},validation:{tag:D.FormValidation.Required,target:D.FormValidation.Required}}),Ce=Ie(M?.branches??[],P,u,x.target),V=(0,g.useRef)(0),K=(0,g.useRef)(!1);(0,g.useEffect)(()=>{K.current||U||(K.current=!0,m("tag",h),m("title",h))},[U,h]);let Y=(0,g.useRef)(!1);(0,g.useEffect)(()=>{Y.current||c||!M||(Y.current=!0,m("target",M.branches.includes("main")?"main":M.defaultBranch))},[M,c]);function F(){V.current+=1}async function _e(){let l=x.tag.trim(),_=x.target||void 0;if(!l){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Enter a tag first"});return}let b=++V.current,S=await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Generating release notes"});try{let{data:j}=await e.repos.generateReleaseNotes({owner:t,repo:a,tag_name:l,target_commitish:_});if(b!==V.current){await S.hide();return}m("notes",j.body??""),y(!0),S.style=s.Toast.Style.Success,S.title="Release notes generated"}catch(j){if(b!==V.current){await S.hide();return}S.style=s.Toast.Style.Failure,S.title="Failed generating release notes",S.message=N(j)}}function De(l){F();let _=x.tag;m("tag",l),(!x.title||x.title===_)&&m("title",l),r&&(m("notes",""),y(!1))}function Ue(l){F(),m("target",l),r&&(m("notes",""),y(!1))}function fe(l){F(),m("notes",l),r&&y(!1)}let xe=E?`${n} \xB7 ${E.tag_name}`:n;return(0,p.jsxs)(s.Form,{isLoading:c||U,navigationTitle:xe,searchBarAccessory:E?(0,p.jsx)(s.Form.LinkAccessory,{text:`Latest release: ${E.tag_name}`,target:E.html_url}):U?void 0:(0,p.jsx)(s.Form.LinkAccessory,{text:"No releases yet",target:`https://github.com/${n}/releases`}),actions:(0,p.jsxs)(s.ActionPanel,{children:[(0,p.jsx)(s.Action.SubmitForm,{title:"Create Release",icon:s.Icon.Upload,onSubmit:Ee}),(0,p.jsx)(s.Action,{title:r?"Regenerate Release Notes":"Generate Release Notes",icon:s.Icon.Wand,shortcut:{macOS:{modifiers:["cmd"],key:"g"},Windows:{modifiers:["ctrl"],key:"g"}},onAction:_e}),(0,p.jsx)(s.Action.OpenInBrowser,{title:"Open Releases in Browser",url:`https://github.com/${n}/releases`})]}),children:[(0,p.jsx)(s.Form.TextField,{...f.tag,title:"Tag",placeholder:"v1.0.0",info:h?`Suggested: ${h}`:void 0,onChange:De}),(0,p.jsx)(s.Form.TextField,{...f.title,title:"Title",placeholder:"Defaults to the tag name"}),(0,p.jsx)(s.Form.Dropdown,{...f.target,title:"Target",isLoading:c||T,throttle:!0,onSearchTextChange:I,onChange:Ue,children:Ce.map(l=>(0,p.jsx)(s.Form.Dropdown.Item,{title:l,value:l},l))}),(0,p.jsx)(s.Form.Checkbox,{...f.draft,label:"Draft"}),(0,p.jsx)(s.Form.Checkbox,{...f.prerelease,label:"Pre-release"}),(0,p.jsx)(s.Form.Separator,{}),(0,p.jsx)(s.Form.TextArea,{...f.notes,title:"Notes",placeholder:"Generate notes from merged pull requests or write your own Markdown.",enableMarkdown:!0,info:"Leave empty to let GitHub generate the release notes automatically.",onChange:fe})]})}var oa=Me(na);
