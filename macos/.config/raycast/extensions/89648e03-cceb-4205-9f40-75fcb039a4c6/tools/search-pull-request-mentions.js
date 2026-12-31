"use strict";var j=Object.create;var y=Object.defineProperty;var F=Object.getOwnPropertyDescriptor;var k=Object.getOwnPropertyNames;var z=Object.getPrototypeOf,G=Object.prototype.hasOwnProperty;var H=(n,o)=>{for(var e in o)y(n,e,{get:o[e],enumerable:!0})},m=(n,o,e,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of k(o))!G.call(n,a)&&a!==e&&y(n,a,{get:()=>o[a],enumerable:!(t=F(o,a))||t.enumerable});return n};var Q=(n,o,e)=>(e=n!=null?j(z(n)):{},m(o||!n||!n.__esModule?y(e,"default",{value:n,enumerable:!0}):e,n)),$=n=>m(y({},"__esModule",{value:!0}),n);var bt={};H(bt,{default:()=>dt});module.exports=$(bt);var D=require("@octokit/rest"),U=require("@raycast/api"),x=require("@raycast/utils"),f=require("graphql-request");var i=Q(require("graphql-tag")),s=i.default`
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
`,W=i.default`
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
`,K=i.default`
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
`,R=i.default`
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
`,A=i.default`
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
`,P=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Y=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,E=i.default`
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
  ${Y}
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
`,Z=i.default`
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
`,X=i.default`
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
`,C=i.default`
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
`,J=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,ee=i.default`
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
`,te=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,ae=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,re=i.default`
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
  ${W}
`,ne=i.default`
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
`,oe=i.default`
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
`,ie=i.default`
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
`,ue=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${K}
`,se=i.default`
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
`,pe=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${l}
`,le=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,ye=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,ce=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Se=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,de=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,be=i.default`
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
`,Ie=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${R}
`,Me=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${A}
`,ge=i.default`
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
  ${R}
  ${A}
`,me=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${P}
`,Re=i.default`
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
  ${P}
`,Ae=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Pe=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${E}
`,Ee=i.default`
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
`,Ce=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Z}
`,_e=i.default`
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
`,De=i.default`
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
`,Ue=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${X}
`,xe=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,fe=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ve=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Te=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,he=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Be=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,we=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Oe=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Ve=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,qe=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Le=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Ne=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,je=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Fe=i.default`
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
`,ke=i.default`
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
`,ze=i.default`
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
`,Ge=i.default`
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
`,He=i.default`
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
`,Qe=i.default`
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
`,$e=i.default`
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
  ${C}
  ${u}
`,We=i.default`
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
  ${C}
`,Ke=i.default`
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
`,Ye=i.default`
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
  ${J}
`,Ze=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Xe=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Je=i.default`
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
`,et=i.default`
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
  ${E}
`,tt=i.default`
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
`,at=i.default`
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
`,rt=i.default`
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
`,nt=(n,o,e,t)=>n();function _(n,o=nt){return{createLinkedBranch(e,t,a){return o(r=>n.request({document:ee,variables:e,requestHeaders:{...t,...r},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return o(r=>n.request({document:te,variables:e,requestHeaders:{...t,...r},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return o(r=>n.request({document:ae,variables:e,requestHeaders:{...t,...r},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return o(r=>n.request({document:re,variables:e,requestHeaders:{...t,...r},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return o(r=>n.request({document:ne,variables:e,requestHeaders:{...t,...r},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return o(r=>n.request({document:oe,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return o(r=>n.request({document:ie,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return o(r=>n.request({document:ue,variables:e,requestHeaders:{...t,...r},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return o(r=>n.request({document:se,variables:e,requestHeaders:{...t,...r},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return o(r=>n.request({document:pe,variables:e,requestHeaders:{...t,...r},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return o(r=>n.request({document:le,variables:e,requestHeaders:{...t,...r},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return o(r=>n.request({document:ye,variables:e,requestHeaders:{...t,...r},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return o(r=>n.request({document:ce,variables:e,requestHeaders:{...t,...r},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return o(r=>n.request({document:Se,variables:e,requestHeaders:{...t,...r},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return o(r=>n.request({document:de,variables:e,requestHeaders:{...t,...r},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return o(r=>n.request({document:be,variables:e,requestHeaders:{...t,...r},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return o(r=>n.request({document:Ie,variables:e,requestHeaders:{...t,...r},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return o(r=>n.request({document:Me,variables:e,requestHeaders:{...t,...r},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return o(r=>n.request({document:ge,variables:e,requestHeaders:{...t,...r},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return o(r=>n.request({document:me,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return o(r=>n.request({document:Re,variables:e,requestHeaders:{...t,...r},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return o(r=>n.request({document:Ae,variables:e,requestHeaders:{...t,...r},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return o(r=>n.request({document:Pe,variables:e,requestHeaders:{...t,...r},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return o(r=>n.request({document:Ee,variables:e,requestHeaders:{...t,...r},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return o(r=>n.request({document:Ce,variables:e,requestHeaders:{...t,...r},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return o(r=>n.request({document:_e,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return o(r=>n.request({document:De,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return o(r=>n.request({document:Ue,variables:e,requestHeaders:{...t,...r},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return o(r=>n.request({document:xe,variables:e,requestHeaders:{...t,...r},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return o(r=>n.request({document:fe,variables:e,requestHeaders:{...t,...r},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return o(r=>n.request({document:ve,variables:e,requestHeaders:{...t,...r},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return o(r=>n.request({document:Te,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return o(r=>n.request({document:he,variables:e,requestHeaders:{...t,...r},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return o(r=>n.request({document:Be,variables:e,requestHeaders:{...t,...r},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return o(r=>n.request({document:we,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return o(r=>n.request({document:Oe,variables:e,requestHeaders:{...t,...r},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return o(r=>n.request({document:Ve,variables:e,requestHeaders:{...t,...r},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return o(r=>n.request({document:qe,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return o(r=>n.request({document:Le,variables:e,requestHeaders:{...t,...r},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return o(r=>n.request({document:Ne,variables:e,requestHeaders:{...t,...r},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return o(r=>n.request({document:je,variables:e,requestHeaders:{...t,...r},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return o(r=>n.request({document:Fe,variables:e,requestHeaders:{...t,...r},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return o(r=>n.request({document:ke,variables:e,requestHeaders:{...t,...r},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return o(r=>n.request({document:ze,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return o(r=>n.request({document:Ge,variables:e,requestHeaders:{...t,...r},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return o(r=>n.request({document:He,variables:e,requestHeaders:{...t,...r},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return o(r=>n.request({document:Qe,variables:e,requestHeaders:{...t,...r},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return o(r=>n.request({document:$e,variables:e,requestHeaders:{...t,...r},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return o(r=>n.request({document:We,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return o(r=>n.request({document:Ke,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return o(r=>n.request({document:Ye,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return o(r=>n.request({document:Ze,variables:e,requestHeaders:{...t,...r},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return o(r=>n.request({document:Xe,variables:e,requestHeaders:{...t,...r},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return o(r=>n.request({document:Je,variables:e,requestHeaders:{...t,...r},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return o(r=>n.request({document:et,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return o(r=>n.request({document:tt,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return o(r=>n.request({document:at,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewerStatsDetails","query",e)},widgetItem(e,t,a){return o(r=>n.request({document:rt,variables:e,requestHeaders:{...t,...r},signal:a}),"widgetItem","query",e)}}}var d=null,b=null,v=null,ot=(0,U.getPreferenceValues)();function it({token:n,type:o}){let e=o==="personal"?`token ${n}`:`bearer ${n}`;v=n,d=_(new f.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),b=new D.Octokit({auth:n})}var T=x.OAuthService.github({personalAccessToken:ot.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:it});function h(){if(!d||!b)throw new Error("GitHub clients not initialized");return{github:d,octokit:b,token:v}}var I="[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})",M="[A-Za-z0-9._-]{1,100}",B="[1-9][0-9]{0,9}",Pt=new RegExp(`^github://(issues|pulls)/(${I})/(${M})/(${B})$`),Et=new RegExp(`^github://repos/(${I})/(${M})$`),ut=new RegExp(`^(?:https?://github\\.com/)?(${I})/(${M})(?:#|/(?:issues|pull)/)(${B})(?:[/?#].*)?$`,"i");function st(n){return n!=="."&&n!==".."}function w(n){let o=ut.exec(n.trim());if(!(!o||!st(o[2])))return{owner:o[1],name:o[2],number:Number(o[3])}}function O(n,o){let e=o.replace(/(^|\s)#(\d+)(?=\s|$)/g,"$1$2").trim();return e?`is:${n} archived:false ${e}`:`is:${n} is:open archived:false involves:@me sort:updated-desc`}function pt(n){let[o,e]=n.split("/");return{owner:o,name:e}}function lt(...n){return n.filter(Boolean).join(" \xB7 ")}function yt(n){return n.merged?"Merged":n.closed?"Closed":n.isDraft?"Draft":"Open"}var ct={Open:"mentions/pull-request-open.svg",Draft:"mentions/pull-request-draft.svg",Merged:"mentions/pull-request-merged.svg",Closed:"mentions/pull-request-closed.svg"};function g(n){let{owner:o,name:e}=pt(n.repository.nameWithOwner),t=yt(n);return{title:n.title,uri:`github://pulls/${o}/${e}/${n.number}`,description:lt(`${n.repository.nameWithOwner}#${n.number}`,t,n.author?.login),icon:ct[t]}}function V(n,o){return(n??[]).filter(e=>typeof e=="object"&&e!==null&&o in e)}function q(n,o){let e=new Set,t=[];for(let a of n){let r=o(a);if(!e.has(r.uri)&&(e.add(r.uri),t.push(r),t.length===50))break}return t}var L=require("@raycast/utils");var N=(0,L.withAccessToken)(T);var dt=N(async({query:n})=>{let{github:o}=h(),e=w(n);if(e){let r=(await o.issueOrPullRequestMention({owner:e.owner,name:e.name,number:e.number}).catch(()=>{}))?.repository?.issueOrPullRequest;if(r?.__typename==="PullRequest")return[g(r)]}let t=await o.searchPullRequestMentions({query:O("pr",n),numberOfItems:20});return q(V(t.search.nodes,"number"),g)});
