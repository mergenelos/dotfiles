"use strict";var de=Object.create;var U=Object.defineProperty;var be=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var ge=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var me=(r,o)=>{for(var e in o)U(r,e,{get:o[e],enumerable:!0})},N=(r,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let t of Ie(o))!Me.call(r,t)&&t!==e&&U(r,t,{get:()=>o[t],enumerable:!(a=be(o,t))||a.enumerable});return r};var Re=(r,o,e)=>(e=r!=null?de(ge(r)):{},N(o||!r||!r.__esModule?U(e,"default",{value:r,enumerable:!0}):e,r)),Ae=r=>N(U({},"__esModule",{value:!0}),r);var jt={};me(jt,{default:()=>Ft});module.exports=Ae(jt);var V=require("@raycast/api"),ce=require("@raycast/utils"),Se=require("react");var Q=require("@octokit/rest"),$=require("@raycast/api"),W=require("@raycast/utils"),K=require("graphql-request");var i=Re(require("graphql-tag")),P=i.default`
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
`,Pe=i.default`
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
  ${P}
`,S=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,E=i.default`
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
  ${S}
`,C=i.default`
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
  ${E}
  ${P}
  ${S}
`,Ee=i.default`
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
  ${E}
  ${P}
  ${S}
`,F=i.default`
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
`,j=i.default`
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
`,k=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Ce=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,z=i.default`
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
  ${E}
  ${Ce}
`,v=i.default`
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
  ${P}
  ${E}
  ${S}
`,_e=i.default`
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
  ${P}
  ${E}
  ${S}
`,De=i.default`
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
`,G=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,T=i.default`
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
`,Ue=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,fe=i.default`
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
`,xe=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,ve=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Te=i.default`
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
  ${Pe}
`,he=i.default`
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
`,we=i.default`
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
  ${S}
`,Oe=i.default`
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
`,Be=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ee}
`,qe=i.default`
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
  ${C}
`,Ve=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${C}
`,Le=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Ne=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Fe=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,je=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ke=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ze=i.default`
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
  ${C}
`,Ge=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${F}
`,He=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${j}
`,Qe=i.default`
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
  ${F}
  ${j}
`,$e=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${k}
`,We=i.default`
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
  ${k}
`,Ke=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Ye=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${z}
`,Ze=i.default`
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
  ${v}
`,Xe=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${_e}
`,Je=i.default`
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
  ${S}
`,et=i.default`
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
`,tt=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${De}
`,at=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,rt=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,nt=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ot=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,it=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,st=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ut=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,pt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,lt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,yt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ct=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,St=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,dt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,bt=i.default`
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
`,It=i.default`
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
  ${v}
`,gt=i.default`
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
  ${T}
`,Mt=i.default`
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
  ${T}
`,mt=i.default`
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
`,Rt=i.default`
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
`,At=i.default`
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
  ${G}
  ${S}
`,Pt=i.default`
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
  ${G}
`,Et=i.default`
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
  ${C}
`,Ct=i.default`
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
  ${Ue}
`,_t=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Dt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ut=i.default`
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
  ${T}
`,ft=i.default`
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
  ${S}
  ${z}
`,xt=i.default`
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
  ${S}
`,vt=i.default`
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
`,Tt=i.default`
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
  ${v}
  ${C}
`,ht=(r,o,e,a)=>r();function H(r,o=ht){return{createLinkedBranch(e,a,t){return o(n=>r.request({document:fe,variables:e,requestHeaders:{...a,...n},signal:t}),"createLinkedBranch","mutation",e)},createRef(e,a,t){return o(n=>r.request({document:xe,variables:e,requestHeaders:{...a,...n},signal:t}),"createRef","mutation",e)},deleteLinkedBranch(e,a,t){return o(n=>r.request({document:ve,variables:e,requestHeaders:{...a,...n},signal:t}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,a,t){return o(n=>r.request({document:Te,variables:e,requestHeaders:{...a,...n},signal:t}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,a,t){return o(n=>r.request({document:he,variables:e,requestHeaders:{...a,...n},signal:t}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,a,t){return o(n=>r.request({document:we,variables:e,requestHeaders:{...a,...n},signal:t}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,a,t){return o(n=>r.request({document:Oe,variables:e,requestHeaders:{...a,...n},signal:t}),"repositoryProjectsForIssues","query",e)},issueDetails(e,a,t){return o(n=>r.request({document:Be,variables:e,requestHeaders:{...a,...n},signal:t}),"issueDetails","query",e)},searchIssues(e,a,t){return o(n=>r.request({document:qe,variables:e,requestHeaders:{...a,...n},signal:t}),"searchIssues","query",e)},issueByNumber(e,a,t){return o(n=>r.request({document:Ve,variables:e,requestHeaders:{...a,...n},signal:t}),"issueByNumber","query",e)},closeIssue(e,a,t){return o(n=>r.request({document:Le,variables:e,requestHeaders:{...a,...n},signal:t}),"closeIssue","mutation",e)},reopenIssue(e,a,t){return o(n=>r.request({document:Ne,variables:e,requestHeaders:{...a,...n},signal:t}),"reopenIssue","mutation",e)},changeIssueAssignees(e,a,t){return o(n=>r.request({document:Fe,variables:e,requestHeaders:{...a,...n},signal:t}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,a,t){return o(n=>r.request({document:je,variables:e,requestHeaders:{...a,...n},signal:t}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,a,t){return o(n=>r.request({document:ke,variables:e,requestHeaders:{...a,...n},signal:t}),"addIssueToProject","mutation",e)},createIssue(e,a,t){return o(n=>r.request({document:ze,variables:e,requestHeaders:{...a,...n},signal:t}),"createIssue","mutation",e)},searchIssueMentions(e,a,t){return o(n=>r.request({document:Ge,variables:e,requestHeaders:{...a,...n},signal:t}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,a,t){return o(n=>r.request({document:He,variables:e,requestHeaders:{...a,...n},signal:t}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,a,t){return o(n=>r.request({document:Qe,variables:e,requestHeaders:{...a,...n},signal:t}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,a,t){return o(n=>r.request({document:$e,variables:e,requestHeaders:{...a,...n},signal:t}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,a,t){return o(n=>r.request({document:We,variables:e,requestHeaders:{...a,...n},signal:t}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,a,t){return o(n=>r.request({document:Ke,variables:e,requestHeaders:{...a,...n},signal:t}),"changeProjectStatus","mutation",e)},projectDetails(e,a,t){return o(n=>r.request({document:Ye,variables:e,requestHeaders:{...a,...n},signal:t}),"projectDetails","query",e)},searchPullRequests(e,a,t){return o(n=>r.request({document:Ze,variables:e,requestHeaders:{...a,...n},signal:t}),"searchPullRequests","query",e)},pullRequestDetails(e,a,t){return o(n=>r.request({document:Xe,variables:e,requestHeaders:{...a,...n},signal:t}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,a,t){return o(n=>r.request({document:Je,variables:e,requestHeaders:{...a,...n},signal:t}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,a,t){return o(n=>r.request({document:et,variables:e,requestHeaders:{...a,...n},signal:t}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,a,t){return o(n=>r.request({document:tt,variables:e,requestHeaders:{...a,...n},signal:t}),"pullRequestCommits","query",e)},closePullRequest(e,a,t){return o(n=>r.request({document:at,variables:e,requestHeaders:{...a,...n},signal:t}),"closePullRequest","mutation",e)},reopenPullRequest(e,a,t){return o(n=>r.request({document:rt,variables:e,requestHeaders:{...a,...n},signal:t}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,a,t){return o(n=>r.request({document:nt,variables:e,requestHeaders:{...a,...n},signal:t}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,a,t){return o(n=>r.request({document:ot,variables:e,requestHeaders:{...a,...n},signal:t}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,a,t){return o(n=>r.request({document:it,variables:e,requestHeaders:{...a,...n},signal:t}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,a,t){return o(n=>r.request({document:st,variables:e,requestHeaders:{...a,...n},signal:t}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,a,t){return o(n=>r.request({document:ut,variables:e,requestHeaders:{...a,...n},signal:t}),"addPullRequestToProject","mutation",e)},requestReview(e,a,t){return o(n=>r.request({document:pt,variables:e,requestHeaders:{...a,...n},signal:t}),"requestReview","mutation",e)},mergePullRequest(e,a,t){return o(n=>r.request({document:lt,variables:e,requestHeaders:{...a,...n},signal:t}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,a,t){return o(n=>r.request({document:yt,variables:e,requestHeaders:{...a,...n},signal:t}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,a,t){return o(n=>r.request({document:ct,variables:e,requestHeaders:{...a,...n},signal:t}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,a,t){return o(n=>r.request({document:St,variables:e,requestHeaders:{...a,...n},signal:t}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,a,t){return o(n=>r.request({document:dt,variables:e,requestHeaders:{...a,...n},signal:t}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,a,t){return o(n=>r.request({document:bt,variables:e,requestHeaders:{...a,...n},signal:t}),"createPullRequest","mutation",e)},initPullRequest(e,a,t){return o(n=>r.request({document:It,variables:e,requestHeaders:{...a,...n},signal:t}),"initPullRequest","mutation",e)},searchRepositories(e,a,t){return o(n=>r.request({document:gt,variables:e,requestHeaders:{...a,...n},signal:t}),"searchRepositories","query",e)},myLatestRepositories(e,a,t){return o(n=>r.request({document:Mt,variables:e,requestHeaders:{...a,...n},signal:t}),"myLatestRepositories","query",e)},milestonesForRepository(e,a,t){return o(n=>r.request({document:mt,variables:e,requestHeaders:{...a,...n},signal:t}),"milestonesForRepository","query",e)},commentsForPullRequest(e,a,t){return o(n=>r.request({document:Rt,variables:e,requestHeaders:{...a,...n},signal:t}),"commentsForPullRequest","query",e)},dataForRepository(e,a,t){return o(n=>r.request({document:At,variables:e,requestHeaders:{...a,...n},signal:t}),"dataForRepository","query",e)},searchRepositoryBranches(e,a,t){return o(n=>r.request({document:Pt,variables:e,requestHeaders:{...a,...n},signal:t}),"searchRepositoryBranches","query",e)},repositoryIssues(e,a,t){return o(n=>r.request({document:Et,variables:e,requestHeaders:{...a,...n},signal:t}),"repositoryIssues","query",e)},repositoryReleases(e,a,t){return o(n=>r.request({document:Ct,variables:e,requestHeaders:{...a,...n},signal:t}),"repositoryReleases","query",e)},addStar(e,a,t){return o(n=>r.request({document:_t,variables:e,requestHeaders:{...a,...n},signal:t}),"addStar","mutation",e)},removeStar(e,a,t){return o(n=>r.request({document:Dt,variables:e,requestHeaders:{...a,...n},signal:t}),"removeStar","mutation",e)},myStarredRepositories(e,a,t){return o(n=>r.request({document:Ut,variables:e,requestHeaders:{...a,...n},signal:t}),"myStarredRepositories","query",e)},getViewer(e,a,t){return o(n=>r.request({document:ft,variables:e,requestHeaders:{...a,...n},signal:t}),"getViewer","query",e)},getViewerStats(e,a,t){return o(n=>r.request({document:xt,variables:e,requestHeaders:{...a,...n},signal:t}),"getViewerStats","query",e)},getViewerStatsDetails(e,a,t){return o(n=>r.request({document:vt,variables:e,requestHeaders:{...a,...n},signal:t}),"getViewerStatsDetails","query",e)},widgetItem(e,a,t){return o(n=>r.request({document:Tt,variables:e,requestHeaders:{...a,...n},signal:t}),"widgetItem","query",e)}}}var h=null,w=null,Y=null,wt=(0,$.getPreferenceValues)();function Ot({token:r,type:o}){let e=o==="personal"?`token ${r}`:`bearer ${r}`;Y=r,h=H(new K.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),w=new Q.Octokit({auth:r})}var Z=W.OAuthService.github({personalAccessToken:wt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Ot});function I(){if(!h||!w)throw new Error("GitHub clients not initialized");return{github:h,octokit:w,token:Y}}var b=require("@raycast/api");var ae=require("@raycast/utils");var O=require("node:child_process");var J=require("node:util"),l=require("@raycast/api"),Bt=require("@raycast/utils");function M(r){return r?.response?.errors?r.response.errors[0].message:r instanceof Error?r.message:String(r)}var ea=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:l.Color.PrimaryText},shortcut:l.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:l.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:l.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:l.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:l.Color.PrimaryText}}];var qt=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Vt=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],Lt=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],ta=qt[0].value,aa=Vt[0].value,ra=Lt[0].value;var na=(0,J.promisify)(O.execFile);var _="\x1B",X="\x07",oa=new RegExp(`${_}][^${X}${_}]*(?:${X}|${_}\\\\)`,"g"),ia=new RegExp(`${_}\\[[0-9;?]*[A-Za-z]`,"g"),sa=new RegExp(`${_}\\([0-9A-Za-z]`,"g");var ee=require("@raycast/utils");function te(){let{github:r}=I(),{data:o}=(0,ee.useCachedPromise)(async()=>(await r.getViewer()).viewer);return o}function re(){let{github:r}=I(),a=["user:@me",...te()?.organizations?.nodes?.flatMap(t=>t?.login?[`org:${t.login}`]:[])??[]].join(" ");return(0,ae.useCachedPromise)(async t=>{let g=(await Promise.allSettled(t.split(" ").map(p=>r.searchRepositories({query:`${p} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(p=>p.status==="fulfilled"?p.value.search.nodes:[]);return[...new Map(g.map(p=>[p.id,p])).values()].sort((p,y)=>new Date(y.updatedAt).getTime()-new Date(p.updatedAt).getTime())},[a])}var m=require("react/jsx-runtime");function B({setSelectedRepository:r,withAllRepositories:o=!0}){let{data:e}=re();return(0,m.jsxs)(b.List.Dropdown,{tooltip:"Select Repository",storeValue:!0,onChange:r,children:[o?(0,m.jsx)(b.List.Dropdown.Item,{value:"",title:"All Repositories",icon:b.Icon.List}):null,e&&e.length>0?(0,m.jsx)(b.List.Dropdown.Section,{children:e.map(a=>(0,m.jsx)(b.List.Dropdown.Item,{title:a.nameWithOwner,value:a.nameWithOwner,icon:{source:a.owner.avatarUrl,mask:b.Image.Mask.Circle}},a.id))}):null]})}var se=require("@raycast/api");var u=require("@raycast/api"),ne=require("date-fns");function oe(r){let o=r.status,e=r.conclusion;switch(o){case"queued":return{value:{source:u.Icon.Circle,tintColor:u.Color.Yellow},tooltip:"Status: In Queue"};case"in_progress":return{value:{source:u.Icon.Circle,tintColor:u.Color.Yellow},tooltip:"Status: In Progress"};case"completed":switch(e){case"success":return{value:{source:u.Icon.CheckCircle,tintColor:u.Color.Green},tooltip:`Status: Completed in ${(0,ne.differenceInSeconds)(new Date(r.updated_at),new Date(r.created_at))}s`};case"failure":case"startup_failure":return{value:{source:u.Icon.XMarkCircle,tintColor:u.Color.Red},tooltip:"Status: Failure"};case"neutral":return{value:{source:u.Icon.Circle,tintColor:u.Color.SecondaryText},tooltip:"Status: Neutral"};case"cancelled":return{value:{source:u.Icon.MinusCircle,tintColor:u.Color.SecondaryText},tooltip:"Status: Cancelled"};case"skipped":return{value:{source:u.Icon.Circle,tintColor:u.Color.SecondaryText},tooltip:"Status: Skipped"};case"timed_out":return{value:{source:u.Icon.Circle,tintColor:u.Color.SecondaryText},tooltip:"Status: Timed Out"};case"action_required":return{value:{source:u.Icon.Circle,tintColor:u.Color.SecondaryText},tooltip:"Status: Action Required"};default:return{source:u.Icon.QuestionMark,tooltip:"Status: Unknown"}}default:return{source:u.Icon.QuestionMark,tooltip:"Status: Unknown"}}}var s=require("@raycast/api");var d=require("react/jsx-runtime");function ie({workflowRun:r,repository:o,mutateList:e}){let{octokit:a}=I(),[t,n]=o.split("/"),g=r.head_sha.slice(0,7),p=[r.head_sha],y=[{text:g,tooltip:`Author: ${r.head_commit?.author?.name??r.head_commit?.author?.email}`}];r.head_branch&&(y.unshift({text:r.head_branch}),p.push(r.head_branch));async function D(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Sending re-run request"});try{await a.actions.reRunWorkflow({run_id:r.id,owner:t,repo:n}),await e(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Sent re-run request",message:"Refresh in 5-10 seconds."})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed sending re-run request",message:M(c)})}}async function f(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Sending re-run workflow failed jobs request"});try{await a.actions.reRunWorkflowFailedJobs({run_id:r.id,owner:t,repo:n}),await e(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Sent re-run workflow failed jobs request",message:"Refresh in 5-10 seconds."})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed sending re-run workflow failed jobs request",message:M(c)})}}async function x(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Sending cancel request"});try{await a.actions.cancelWorkflowRun({run_id:r.id,owner:t,repo:n}),await e(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Sent cancel request",message:"Refresh in 10-15 seconds."})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed sending cancel request",message:M(c)})}}async function A(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Deleting Run"});try{await a.actions.deleteWorkflowRun({run_id:r.id,owner:t,repo:n}),await e(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Deleted run"})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed deleting run",message:M(c)})}}return(0,d.jsxs)(s.ActionPanel,{title:g,children:[(0,d.jsx)(s.Action.OpenInBrowser,{url:r.html_url}),r.status==="completed"?(0,d.jsx)(s.Action,{title:"Rerun Workflow",icon:s.Icon.Clock,onAction:D}):null,r.status==="completed"&&r.conclusion!=="success"?(0,d.jsx)(s.Action,{title:"Rerun Workflow Failed Jobs",icon:s.Icon.Redo,onAction:f,shortcut:{macOS:{modifiers:["cmd","shift"],key:"f"},Windows:{modifiers:["ctrl","shift"],key:"f"}}}):null,r.status==="queued"||r.status==="in_progress"?(0,d.jsx)(s.Action,{title:"Cancel Run",icon:s.Icon.XMarkCircle,onAction:x}):null,(0,d.jsx)(s.Action,{icon:s.Icon.Trash,title:"Delete Run",style:s.Action.Style.Destructive,onAction:A,shortcut:s.Keyboard.Shortcut.Common.Remove}),(0,d.jsx)(s.ActionPanel.Section,{children:(0,d.jsx)(s.Action,{icon:s.Icon.ArrowClockwise,title:"Refresh",onAction:e,shortcut:s.Keyboard.Shortcut.Common.Refresh})})]})}var q=require("react/jsx-runtime");function ue({workflowRun:r,repository:o,mutateList:e}){let a=r.head_sha.slice(0,7),t=[r.head_sha],n=[{text:a,tooltip:`Author: ${r.head_commit?.author?.name??r.head_commit?.author?.email}`}];return r.head_branch&&(n.unshift({tag:r.head_branch}),t.push(r.head_branch)),(0,q.jsx)(se.List.Item,{icon:oe(r),title:`${r.name}: ${r.head_commit?.message}`,accessories:n,keywords:t,actions:(0,q.jsx)(ie,{workflowRun:r,repository:o,mutateList:e})})}var pe=require("@raycast/utils");var le=(0,pe.withAccessToken)(Z);var R=require("react/jsx-runtime"),ye=25;function Nt(){let{octokit:r}=I(),[o,e]=(0,Se.useState)(null),{data:a,isLoading:t,mutate:n,pagination:g}=(0,ce.useCachedPromise)(y=>async({cursor:D})=>{let[f,x]=y.split("/"),A=D?Number(D):1,c=await r.actions.listWorkflowRunsForRepo({owner:f,repo:x,per_page:ye,page:A}),L=A*ye<c.data.total_count;return{data:c.data.workflow_runs,hasMore:L,cursor:L?String(A+1):void 0}},[o],{execute:!!o}),p=[...new Map((a??[]).map(y=>[y.id,y])).values()];return(0,R.jsxs)(V.List,{isLoading:t,searchBarPlaceholder:"Filter by title, branch, or commit",searchBarAccessory:(0,R.jsx)(B,{setSelectedRepository:e,withAllRepositories:!1}),pagination:g,children:[p&&p.length>0?p.map(y=>(0,R.jsx)(ue,{workflowRun:y,repository:y.repository.full_name,mutateList:n},y.id)):null,(0,R.jsx)(V.List.EmptyView,{title:"No recent workflow runs found"})]})}var Ft=le(Nt);
