"use strict";var ne=Object.create;var R=Object.defineProperty;var oe=Object.getOwnPropertyDescriptor;var ie=Object.getOwnPropertyNames;var ue=Object.getPrototypeOf,se=Object.prototype.hasOwnProperty;var pe=(n,o)=>{for(var e in o)R(n,e,{get:o[e],enumerable:!0})},v=(n,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let t of ie(o))!se.call(n,t)&&t!==e&&R(n,t,{get:()=>o[t],enumerable:!(a=oe(o,t))||a.enumerable});return n};var le=(n,o,e)=>(e=n!=null?ne(ue(n)):{},v(o||!n||!n.__esModule?R(e,"default",{value:n,enumerable:!0}):e,n)),ye=n=>v(R({},"__esModule",{value:!0}),n);var ft={};pe(ft,{default:()=>W});module.exports=ye(ft);var u=require("@raycast/api"),g=require("@raycast/utils"),A=require("react");var V=require("@octokit/rest"),L=require("@raycast/api"),N=require("@raycast/utils"),j=require("graphql-request");var i=le(require("graphql-tag")),I=i.default`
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
`,ce=i.default`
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
  ${I}
`,l=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,b=i.default`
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
  ${l}
`,M=i.default`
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
  ${b}
  ${I}
  ${l}
`,Se=i.default`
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
  ${b}
  ${I}
  ${l}
`,T=i.default`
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
`,h=i.default`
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
`,w=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,de=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,B=i.default`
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
  ${b}
  ${de}
`,E=i.default`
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
  ${I}
  ${b}
  ${l}
`,Ie=i.default`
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
  ${I}
  ${b}
  ${l}
`,be=i.default`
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
`,O=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,C=i.default`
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
`,Me=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,ge=i.default`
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
`,me=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Re=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ae=i.default`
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
  ${ce}
`,Pe=i.default`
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
`,Ee=i.default`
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
  ${l}
`,Ce=i.default`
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
`,_e=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Se}
`,De=i.default`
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
  ${M}
`,Ue=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${M}
`,xe=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,fe=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,ve=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Te=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,he=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,we=i.default`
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
  ${M}
`,Be=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${T}
`,Oe=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${h}
`,qe=i.default`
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
  ${T}
  ${h}
`,Ve=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${w}
`,Le=i.default`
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
  ${w}
`,Ne=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,je=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${B}
`,Fe=i.default`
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
  ${E}
`,ke=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ie}
`,ze=i.default`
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
  ${l}
`,Ge=i.default`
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
`,He=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${be}
`,Qe=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,$e=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,We=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ke=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Ye=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ze=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Je=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Xe=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,et=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,tt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,at=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,rt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,nt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ot=i.default`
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
`,it=i.default`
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
  ${E}
`,ut=i.default`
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
  ${C}
`,st=i.default`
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
  ${C}
`,pt=i.default`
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
`,lt=i.default`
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
`,yt=i.default`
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
  ${O}
  ${l}
`,ct=i.default`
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
  ${O}
`,St=i.default`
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
  ${M}
`,dt=i.default`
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
  ${Me}
`,It=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,bt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Mt=i.default`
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
  ${C}
`,gt=i.default`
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
  ${l}
  ${B}
`,mt=i.default`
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
  ${l}
`,Rt=i.default`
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
`,At=i.default`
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
  ${E}
  ${M}
`,Pt=(n,o,e,a)=>n();function q(n,o=Pt){return{createLinkedBranch(e,a,t){return o(r=>n.request({document:ge,variables:e,requestHeaders:{...a,...r},signal:t}),"createLinkedBranch","mutation",e)},createRef(e,a,t){return o(r=>n.request({document:me,variables:e,requestHeaders:{...a,...r},signal:t}),"createRef","mutation",e)},deleteLinkedBranch(e,a,t){return o(r=>n.request({document:Re,variables:e,requestHeaders:{...a,...r},signal:t}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,a,t){return o(r=>n.request({document:Ae,variables:e,requestHeaders:{...a,...r},signal:t}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,a,t){return o(r=>n.request({document:Pe,variables:e,requestHeaders:{...a,...r},signal:t}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,a,t){return o(r=>n.request({document:Ee,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,a,t){return o(r=>n.request({document:Ce,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryProjectsForIssues","query",e)},issueDetails(e,a,t){return o(r=>n.request({document:_e,variables:e,requestHeaders:{...a,...r},signal:t}),"issueDetails","query",e)},searchIssues(e,a,t){return o(r=>n.request({document:De,variables:e,requestHeaders:{...a,...r},signal:t}),"searchIssues","query",e)},issueByNumber(e,a,t){return o(r=>n.request({document:Ue,variables:e,requestHeaders:{...a,...r},signal:t}),"issueByNumber","query",e)},closeIssue(e,a,t){return o(r=>n.request({document:xe,variables:e,requestHeaders:{...a,...r},signal:t}),"closeIssue","mutation",e)},reopenIssue(e,a,t){return o(r=>n.request({document:fe,variables:e,requestHeaders:{...a,...r},signal:t}),"reopenIssue","mutation",e)},changeIssueAssignees(e,a,t){return o(r=>n.request({document:ve,variables:e,requestHeaders:{...a,...r},signal:t}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,a,t){return o(r=>n.request({document:Te,variables:e,requestHeaders:{...a,...r},signal:t}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,a,t){return o(r=>n.request({document:he,variables:e,requestHeaders:{...a,...r},signal:t}),"addIssueToProject","mutation",e)},createIssue(e,a,t){return o(r=>n.request({document:we,variables:e,requestHeaders:{...a,...r},signal:t}),"createIssue","mutation",e)},searchIssueMentions(e,a,t){return o(r=>n.request({document:Be,variables:e,requestHeaders:{...a,...r},signal:t}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,a,t){return o(r=>n.request({document:Oe,variables:e,requestHeaders:{...a,...r},signal:t}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,a,t){return o(r=>n.request({document:qe,variables:e,requestHeaders:{...a,...r},signal:t}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,a,t){return o(r=>n.request({document:Ve,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,a,t){return o(r=>n.request({document:Le,variables:e,requestHeaders:{...a,...r},signal:t}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,a,t){return o(r=>n.request({document:Ne,variables:e,requestHeaders:{...a,...r},signal:t}),"changeProjectStatus","mutation",e)},projectDetails(e,a,t){return o(r=>n.request({document:je,variables:e,requestHeaders:{...a,...r},signal:t}),"projectDetails","query",e)},searchPullRequests(e,a,t){return o(r=>n.request({document:Fe,variables:e,requestHeaders:{...a,...r},signal:t}),"searchPullRequests","query",e)},pullRequestDetails(e,a,t){return o(r=>n.request({document:ke,variables:e,requestHeaders:{...a,...r},signal:t}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,a,t){return o(r=>n.request({document:ze,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,a,t){return o(r=>n.request({document:Ge,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,a,t){return o(r=>n.request({document:He,variables:e,requestHeaders:{...a,...r},signal:t}),"pullRequestCommits","query",e)},closePullRequest(e,a,t){return o(r=>n.request({document:Qe,variables:e,requestHeaders:{...a,...r},signal:t}),"closePullRequest","mutation",e)},reopenPullRequest(e,a,t){return o(r=>n.request({document:$e,variables:e,requestHeaders:{...a,...r},signal:t}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,a,t){return o(r=>n.request({document:We,variables:e,requestHeaders:{...a,...r},signal:t}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,a,t){return o(r=>n.request({document:Ke,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,a,t){return o(r=>n.request({document:Ye,variables:e,requestHeaders:{...a,...r},signal:t}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,a,t){return o(r=>n.request({document:Ze,variables:e,requestHeaders:{...a,...r},signal:t}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,a,t){return o(r=>n.request({document:Je,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestToProject","mutation",e)},requestReview(e,a,t){return o(r=>n.request({document:Xe,variables:e,requestHeaders:{...a,...r},signal:t}),"requestReview","mutation",e)},mergePullRequest(e,a,t){return o(r=>n.request({document:et,variables:e,requestHeaders:{...a,...r},signal:t}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,a,t){return o(r=>n.request({document:tt,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,a,t){return o(r=>n.request({document:at,variables:e,requestHeaders:{...a,...r},signal:t}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,a,t){return o(r=>n.request({document:rt,variables:e,requestHeaders:{...a,...r},signal:t}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,a,t){return o(r=>n.request({document:nt,variables:e,requestHeaders:{...a,...r},signal:t}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,a,t){return o(r=>n.request({document:ot,variables:e,requestHeaders:{...a,...r},signal:t}),"createPullRequest","mutation",e)},initPullRequest(e,a,t){return o(r=>n.request({document:it,variables:e,requestHeaders:{...a,...r},signal:t}),"initPullRequest","mutation",e)},searchRepositories(e,a,t){return o(r=>n.request({document:ut,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositories","query",e)},myLatestRepositories(e,a,t){return o(r=>n.request({document:st,variables:e,requestHeaders:{...a,...r},signal:t}),"myLatestRepositories","query",e)},milestonesForRepository(e,a,t){return o(r=>n.request({document:pt,variables:e,requestHeaders:{...a,...r},signal:t}),"milestonesForRepository","query",e)},commentsForPullRequest(e,a,t){return o(r=>n.request({document:lt,variables:e,requestHeaders:{...a,...r},signal:t}),"commentsForPullRequest","query",e)},dataForRepository(e,a,t){return o(r=>n.request({document:yt,variables:e,requestHeaders:{...a,...r},signal:t}),"dataForRepository","query",e)},searchRepositoryBranches(e,a,t){return o(r=>n.request({document:ct,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositoryBranches","query",e)},repositoryIssues(e,a,t){return o(r=>n.request({document:St,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryIssues","query",e)},repositoryReleases(e,a,t){return o(r=>n.request({document:dt,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryReleases","query",e)},addStar(e,a,t){return o(r=>n.request({document:It,variables:e,requestHeaders:{...a,...r},signal:t}),"addStar","mutation",e)},removeStar(e,a,t){return o(r=>n.request({document:bt,variables:e,requestHeaders:{...a,...r},signal:t}),"removeStar","mutation",e)},myStarredRepositories(e,a,t){return o(r=>n.request({document:Mt,variables:e,requestHeaders:{...a,...r},signal:t}),"myStarredRepositories","query",e)},getViewer(e,a,t){return o(r=>n.request({document:gt,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewer","query",e)},getViewerStats(e,a,t){return o(r=>n.request({document:mt,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewerStats","query",e)},getViewerStatsDetails(e,a,t){return o(r=>n.request({document:Rt,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewerStatsDetails","query",e)},widgetItem(e,a,t){return o(r=>n.request({document:At,variables:e,requestHeaders:{...a,...r},signal:t}),"widgetItem","query",e)}}}var _=null,D=null,F=null,Et=(0,L.getPreferenceValues)();function Ct({token:n,type:o}){let e=o==="personal"?`token ${n}`:`bearer ${n}`;F=n,_=q(new j.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),D=new V.Octokit({auth:n})}var U=N.OAuthService.github({personalAccessToken:Et.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Ct});function k(){if(!_||!D)throw new Error("GitHub clients not initialized");return{github:_,octokit:D,token:F}}function _t(n,o,e){if(e)return`repo:${e}`;let a=o.filter(Boolean);return n==="all"?"":n==="exclude"?a.map(t=>`-repo:${t}`).join(" "):a.map(t=>`repo:${t}`).join(" ")}var Dt={assigned:"assignee",authored:"author",review:"review-requested"};function Ut(n){return(n??"").split(",").map(o=>o.trim()).filter(o=>o.length>0)}function z(n){let o=Dt[n.view],e=_t(n.filterMode,Ut(n.repositoryList),null);return["is:pr","is:open",`${o}:${n.login}`,n.includeDrafts?"":"draft:false",e].filter(Boolean).join(" ")}var y=class extends Error{};async function G(n){let o=await n.client.getTokens();o?.isExpired()&&!o.refreshToken&&await n.client.removeTokens(),await n.authorize()}async function H(n,o){if(n.personalAccessToken){n.onAuthorize?.({token:n.personalAccessToken,type:"personal"});return}let e=await n.client.getTokens();if(!e?.accessToken)throw new y("Log into your account.");if(e.isExpired()){if(!e.refreshToken)throw new y("Log in again.");let a={client_id:n.clientId,refresh_token:e.refreshToken,grant_type:"refresh_token"},t=n.bodyEncoding==="url-encoded",r=await fetch(n.refreshTokenUrl??n.tokenUrl,{method:"POST",signal:o,headers:{"Content-Type":t?"application/x-www-form-urlencoded":"application/json"},body:t?new URLSearchParams(a):JSON.stringify(a)});if(r.status===400||r.status===401)throw new y("Log in again.");if(!r.ok)throw new Error("Could not refresh the account. Will retry in the background.");let c=n.tokenRefreshResponseParser(await r.json());if(!c.access_token)throw new y("Log in again.");await n.client.setTokens({...c,refresh_token:c.refresh_token??e.refreshToken}),e=await n.client.getTokens()}if(!e?.accessToken)throw new y("Log into your account.");n.onAuthorize?.({token:e.accessToken,type:"oauth",idToken:e.idToken})}var p=require("react/jsx-runtime"),x="My Pull Requests",xt="my-pull-requests";async function Q(n){try{await(0,u.launchCommand)({name:xt,type:u.LaunchType.UserInitiated,context:n})}catch(o){await(0,g.showFailureToast)(o,{title:`Could not open ${x}`})}}function $(){let{widgetPullRequestView:n,widgetIncludeDrafts:o,repositoryFilterMode:e,repositoryList:a}=(0,u.getPreferenceValues)(),t=(0,A.useRef)(null),{data:r,error:c,isLoading:Y,revalidate:m}=(0,g.useCachedPromise)(async(s,J,X,ee)=>{let P=t.current?.signal;await H(U,P);let{octokit:f}=k(),{data:te}=await f.rest.users.getAuthenticated({request:{signal:P}}),ae=z({view:s,login:te.login,includeDrafts:J,filterMode:X,repositoryList:ee}),{data:re}=await f.rest.search.issuesAndPullRequests({q:ae,sort:"updated",order:"desc",per_page:12,request:{signal:P}});return re.items.map(d=>({id:String(d.id),nodeId:d.node_id,title:d.title,number:d.number,state:d.state}))},[n,o,e,a??""],{abortable:t,keepPreviousData:!0,onError:()=>{}});(0,A.useEffect)(()=>{let s=setInterval(m,6e4);return()=>clearInterval(s)},[m]);let S=c instanceof y,Z=(0,p.jsxs)(u.ActionPanel,{children:[(0,p.jsx)(u.Action,{title:S?"Log in":`Open ${x}`,icon:S?u.Icon.Person:u.Icon.List,onAction:async()=>{if(!S)return Q();try{await G(U),await m()}catch(s){await(0,g.showFailureToast)(s,{title:"Could not sign in"})}}}),(0,p.jsx)(u.Action,{title:"Refresh",icon:u.Icon.ArrowClockwise,onAction:m})]});return(0,p.jsxs)(u.Widget.List,{isLoading:Y,actions:Z,children:[S?(0,p.jsx)(u.Widget.EmptyState,{title:"Log into your account",subtitle:"Sign in to GitHub to see your pull requests."}):(0,p.jsx)(u.Widget.EmptyState,{title:x,subtitle:c?"Couldn't load. Try refreshing.":"Nothing here"}),(S?[]:r??[]).map(s=>(0,p.jsx)(u.Widget.List.Item,{id:s.id,title:s.title,subtitle:`#${s.number}`,icon:{source:"pull-request-open.svg",tintColor:s.state==="open"?u.Color.Green:u.Color.Purple},actions:(0,p.jsx)(u.ActionPanel,{children:(0,p.jsx)(u.Action,{title:"Open Pull Request",icon:"pull-request-open.svg",onAction:()=>Q({widgetNodeId:s.nodeId})})})},s.id))]})}var K=require("react/jsx-runtime");function W(){return(0,K.jsx)($,{})}
