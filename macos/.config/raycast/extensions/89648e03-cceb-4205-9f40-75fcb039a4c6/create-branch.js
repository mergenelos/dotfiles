"use strict";var oe=Object.create;var E=Object.defineProperty;var ie=Object.getOwnPropertyDescriptor;var se=Object.getOwnPropertyNames;var ue=Object.getPrototypeOf,pe=Object.prototype.hasOwnProperty;var le=(n,o)=>{for(var e in o)E(n,e,{get:o[e],enumerable:!0})},h=(n,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let t of se(o))!pe.call(n,t)&&t!==e&&E(n,t,{get:()=>o[t],enumerable:!(a=ie(o,t))||a.enumerable});return n};var ye=(n,o,e)=>(e=n!=null?oe(ue(n)):{},h(o||!n||!n.__esModule?E(e,"default",{value:n,enumerable:!0}):e,n)),ce=n=>h(E({},"__esModule",{value:!0}),n);var Tt={};le(Tt,{BranchForm:()=>ae,default:()=>vt});module.exports=ce(Tt);var s=require("@raycast/api"),C=require("@raycast/utils"),te=require("react");var N=require("@octokit/rest"),F=require("@raycast/api"),j=require("@raycast/utils"),k=require("graphql-request");var i=ye(require("graphql-tag")),m=i.default`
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
`,Se=i.default`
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
  ${m}
`,d=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,R=i.default`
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
  ${d}
`,A=i.default`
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
  ${R}
  ${m}
  ${d}
`,de=i.default`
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
  ${R}
  ${m}
  ${d}
`,w=i.default`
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
`,O=i.default`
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
`,B=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,be=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,V=i.default`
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
  ${R}
  ${be}
`,_=i.default`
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
  ${m}
  ${R}
  ${d}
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
  ${m}
  ${R}
  ${d}
`,ge=i.default`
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
`,q=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,D=i.default`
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
`,me=i.default`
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
`,Re=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ae=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Pe=i.default`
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
  ${Se}
`,Ee=i.default`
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
`,Ce=i.default`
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
  ${d}
`,_e=i.default`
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
`,De=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${de}
`,Ue=i.default`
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
  ${A}
`,xe=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${A}
`,fe=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,ve=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Te=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,he=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,we=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Oe=i.default`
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
  ${A}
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
  ${w}
`,Ve=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${O}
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
  ${w}
  ${O}
`,Le=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${B}
`,Ne=i.default`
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
  ${B}
`,Fe=i.default`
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
  ${V}
`,ke=i.default`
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
  ${_}
`,ze=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ie}
`,Ge=i.default`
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
  ${d}
`,He=i.default`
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
`,Qe=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${ge}
`,$e=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,We=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ke=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ye=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Ze=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Xe=i.default`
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
`,et=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,tt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,at=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,rt=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,nt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,ot=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,it=i.default`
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
`,st=i.default`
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
  ${_}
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
  ${D}
`,pt=i.default`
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
  ${D}
`,lt=i.default`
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
`,yt=i.default`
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
`,ct=i.default`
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
  ${q}
  ${d}
`,St=i.default`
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
  ${q}
`,dt=i.default`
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
  ${A}
`,bt=i.default`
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
`,gt=i.default`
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
  ${D}
`,mt=i.default`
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
  ${d}
  ${V}
`,Rt=i.default`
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
  ${d}
`,At=i.default`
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
`,Pt=i.default`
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
  ${_}
  ${A}
`,Et=(n,o,e,a)=>n();function L(n,o=Et){return{createLinkedBranch(e,a,t){return o(r=>n.request({document:me,variables:e,requestHeaders:{...a,...r},signal:t}),"createLinkedBranch","mutation",e)},createRef(e,a,t){return o(r=>n.request({document:Re,variables:e,requestHeaders:{...a,...r},signal:t}),"createRef","mutation",e)},deleteLinkedBranch(e,a,t){return o(r=>n.request({document:Ae,variables:e,requestHeaders:{...a,...r},signal:t}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,a,t){return o(r=>n.request({document:Pe,variables:e,requestHeaders:{...a,...r},signal:t}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,a,t){return o(r=>n.request({document:Ee,variables:e,requestHeaders:{...a,...r},signal:t}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,a,t){return o(r=>n.request({document:Ce,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,a,t){return o(r=>n.request({document:_e,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryProjectsForIssues","query",e)},issueDetails(e,a,t){return o(r=>n.request({document:De,variables:e,requestHeaders:{...a,...r},signal:t}),"issueDetails","query",e)},searchIssues(e,a,t){return o(r=>n.request({document:Ue,variables:e,requestHeaders:{...a,...r},signal:t}),"searchIssues","query",e)},issueByNumber(e,a,t){return o(r=>n.request({document:xe,variables:e,requestHeaders:{...a,...r},signal:t}),"issueByNumber","query",e)},closeIssue(e,a,t){return o(r=>n.request({document:fe,variables:e,requestHeaders:{...a,...r},signal:t}),"closeIssue","mutation",e)},reopenIssue(e,a,t){return o(r=>n.request({document:ve,variables:e,requestHeaders:{...a,...r},signal:t}),"reopenIssue","mutation",e)},changeIssueAssignees(e,a,t){return o(r=>n.request({document:Te,variables:e,requestHeaders:{...a,...r},signal:t}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,a,t){return o(r=>n.request({document:he,variables:e,requestHeaders:{...a,...r},signal:t}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,a,t){return o(r=>n.request({document:we,variables:e,requestHeaders:{...a,...r},signal:t}),"addIssueToProject","mutation",e)},createIssue(e,a,t){return o(r=>n.request({document:Oe,variables:e,requestHeaders:{...a,...r},signal:t}),"createIssue","mutation",e)},searchIssueMentions(e,a,t){return o(r=>n.request({document:Be,variables:e,requestHeaders:{...a,...r},signal:t}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,a,t){return o(r=>n.request({document:Ve,variables:e,requestHeaders:{...a,...r},signal:t}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,a,t){return o(r=>n.request({document:qe,variables:e,requestHeaders:{...a,...r},signal:t}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,a,t){return o(r=>n.request({document:Le,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,a,t){return o(r=>n.request({document:Ne,variables:e,requestHeaders:{...a,...r},signal:t}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,a,t){return o(r=>n.request({document:Fe,variables:e,requestHeaders:{...a,...r},signal:t}),"changeProjectStatus","mutation",e)},projectDetails(e,a,t){return o(r=>n.request({document:je,variables:e,requestHeaders:{...a,...r},signal:t}),"projectDetails","query",e)},searchPullRequests(e,a,t){return o(r=>n.request({document:ke,variables:e,requestHeaders:{...a,...r},signal:t}),"searchPullRequests","query",e)},pullRequestDetails(e,a,t){return o(r=>n.request({document:ze,variables:e,requestHeaders:{...a,...r},signal:t}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,a,t){return o(r=>n.request({document:Ge,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,a,t){return o(r=>n.request({document:He,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,a,t){return o(r=>n.request({document:Qe,variables:e,requestHeaders:{...a,...r},signal:t}),"pullRequestCommits","query",e)},closePullRequest(e,a,t){return o(r=>n.request({document:$e,variables:e,requestHeaders:{...a,...r},signal:t}),"closePullRequest","mutation",e)},reopenPullRequest(e,a,t){return o(r=>n.request({document:We,variables:e,requestHeaders:{...a,...r},signal:t}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,a,t){return o(r=>n.request({document:Ke,variables:e,requestHeaders:{...a,...r},signal:t}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,a,t){return o(r=>n.request({document:Ye,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,a,t){return o(r=>n.request({document:Ze,variables:e,requestHeaders:{...a,...r},signal:t}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,a,t){return o(r=>n.request({document:Xe,variables:e,requestHeaders:{...a,...r},signal:t}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,a,t){return o(r=>n.request({document:Je,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestToProject","mutation",e)},requestReview(e,a,t){return o(r=>n.request({document:et,variables:e,requestHeaders:{...a,...r},signal:t}),"requestReview","mutation",e)},mergePullRequest(e,a,t){return o(r=>n.request({document:tt,variables:e,requestHeaders:{...a,...r},signal:t}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,a,t){return o(r=>n.request({document:at,variables:e,requestHeaders:{...a,...r},signal:t}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,a,t){return o(r=>n.request({document:rt,variables:e,requestHeaders:{...a,...r},signal:t}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,a,t){return o(r=>n.request({document:nt,variables:e,requestHeaders:{...a,...r},signal:t}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,a,t){return o(r=>n.request({document:ot,variables:e,requestHeaders:{...a,...r},signal:t}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,a,t){return o(r=>n.request({document:it,variables:e,requestHeaders:{...a,...r},signal:t}),"createPullRequest","mutation",e)},initPullRequest(e,a,t){return o(r=>n.request({document:st,variables:e,requestHeaders:{...a,...r},signal:t}),"initPullRequest","mutation",e)},searchRepositories(e,a,t){return o(r=>n.request({document:ut,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositories","query",e)},myLatestRepositories(e,a,t){return o(r=>n.request({document:pt,variables:e,requestHeaders:{...a,...r},signal:t}),"myLatestRepositories","query",e)},milestonesForRepository(e,a,t){return o(r=>n.request({document:lt,variables:e,requestHeaders:{...a,...r},signal:t}),"milestonesForRepository","query",e)},commentsForPullRequest(e,a,t){return o(r=>n.request({document:yt,variables:e,requestHeaders:{...a,...r},signal:t}),"commentsForPullRequest","query",e)},dataForRepository(e,a,t){return o(r=>n.request({document:ct,variables:e,requestHeaders:{...a,...r},signal:t}),"dataForRepository","query",e)},searchRepositoryBranches(e,a,t){return o(r=>n.request({document:St,variables:e,requestHeaders:{...a,...r},signal:t}),"searchRepositoryBranches","query",e)},repositoryIssues(e,a,t){return o(r=>n.request({document:dt,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryIssues","query",e)},repositoryReleases(e,a,t){return o(r=>n.request({document:bt,variables:e,requestHeaders:{...a,...r},signal:t}),"repositoryReleases","query",e)},addStar(e,a,t){return o(r=>n.request({document:It,variables:e,requestHeaders:{...a,...r},signal:t}),"addStar","mutation",e)},removeStar(e,a,t){return o(r=>n.request({document:gt,variables:e,requestHeaders:{...a,...r},signal:t}),"removeStar","mutation",e)},myStarredRepositories(e,a,t){return o(r=>n.request({document:Mt,variables:e,requestHeaders:{...a,...r},signal:t}),"myStarredRepositories","query",e)},getViewer(e,a,t){return o(r=>n.request({document:mt,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewer","query",e)},getViewerStats(e,a,t){return o(r=>n.request({document:Rt,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewerStats","query",e)},getViewerStatsDetails(e,a,t){return o(r=>n.request({document:At,variables:e,requestHeaders:{...a,...r},signal:t}),"getViewerStatsDetails","query",e)},widgetItem(e,a,t){return o(r=>n.request({document:Pt,variables:e,requestHeaders:{...a,...r},signal:t}),"widgetItem","query",e)}}}var U=null,x=null,z=null,Ct=(0,F.getPreferenceValues)();function _t({token:n,type:o}){let e=o==="personal"?`token ${n}`:`bearer ${n}`;z=n,U=L(new k.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),x=new N.Octokit({auth:n})}var G=j.OAuthService.github({personalAccessToken:Ct.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:_t});function M(){if(!U||!x)throw new Error("GitHub clients not initialized");return{github:U,octokit:x,token:z}}function f(n){return n?.response?.errors?n.response.errors[0].message:n instanceof Error?n.message:String(n)}var b=require("@raycast/api");var H=require("@raycast/api");function Q(n){return n.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:b.Color.SecondaryText},text:"Closed as not planned",color:b.Color.Purple}:n.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:b.Color.Purple},text:"Closed as completed",color:b.Color.Purple}:n.closed?{icon:{source:"issue-closed.svg",tintColor:b.Color.Purple},text:"Closed",color:b.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:b.Color.Green},text:"Open",color:b.Color.Green}}var $=require("@raycast/utils");var W=(0,$.withAccessToken)(G);var J=require("@raycast/utils");var v=require("node:child_process");var Y=require("node:util"),y=require("@raycast/api"),Dt=require("@raycast/utils");var ea=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:y.Color.PrimaryText},shortcut:y.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:y.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:y.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:y.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:y.Color.PrimaryText}}];var Ut=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],xt=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],ft=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],ta=Ut[0].value,aa=xt[0].value,ra=ft[0].value;var na=(0,Y.promisify)(v.execFile);var P="\x1B",K="\x07",oa=new RegExp(`${P}][^${K}${P}]*(?:${K}|${P}\\\\)`,"g"),ia=new RegExp(`${P}\\[[0-9;?]*[A-Za-z]`,"g"),sa=new RegExp(`${P}\\([0-9A-Za-z]`,"g");var Z=require("@raycast/utils");function X(){let{github:n}=M(),{data:o}=(0,Z.useCachedPromise)(async()=>(await n.getViewer()).viewer);return o}function ee(){let{github:n}=M(),a=["user:@me",...X()?.organizations?.nodes?.flatMap(t=>t?.login?[`org:${t.login}`]:[])??[]].join(" ");return(0,J.useCachedPromise)(async t=>{let p=(await Promise.allSettled(t.split(" ").map(c=>n.searchRepositories({query:`${c} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(c=>c.status==="fulfilled"?c.value.search.nodes:[]);return[...new Map(p.map(c=>[c.id,c])).values()].sort((c,I)=>new Date(I.updatedAt).getTime()-new Date(c.updatedAt).getTime())},[a])}var S=require("react/jsx-runtime");function ae({draftValues:n}){let{github:o}=M(),{data:e,isLoading:a}=ee(),{handleSubmit:t,itemProps:r,values:p,setValue:c}=(0,C.useForm)({onSubmit:async()=>{let u=await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Creating a branch"});try{let l;if(p.issue?.length){let g={repositoryId:p.repository,issueId:p.issue,oid:p.oid};l=(await o.createLinkedBranch({input:p.name===""?g:{...g,name:p.name}})).createLinkedBranch?.linkedBranch?.ref?.name}else if(p.name?.length){let g=p.name.startsWith("refs/heads/")?p.name:`refs/heads/${p.name}`;l=(await o.createRef({input:{repositoryId:p.repository,name:g,oid:p.oid}})).createRef?.ref?.name}u.style=s.Toast.Style.Success,u.title=`${l} is created`,l&&(u.primaryAction={title:"Copy Branch Name",shortcut:s.Keyboard.Shortcut.Common.Copy,onAction:()=>l&&s.Clipboard.copy(l)},u.secondaryAction={title:"Open in Browser",shortcut:s.Keyboard.Shortcut.Common.OpenWith,onAction:async()=>await(0,s.open)(`${p.repoUrl}/tree/${l}`)})}catch(l){(0,s.captureException)(l),u.style=s.Toast.Style.Failure,u.title="Failed creating a branch",u.message=f(l)}},initialValues:{repository:n?.repository??"",issue:n?.issue??"",name:n?.name??""},validation:{name:u=>{if(!p.issue?.length&&!u?.length)return"Name is required when issue is not provided"}}}),{data:I,isLoading:T}=(0,C.useCachedPromise)(async u=>{let l=e?.find(g=>g.id===u);if(l)return await o.repositoryIssues({owner:l.owner.login,name:l.name})},[p.repository],{execute:!!p.repository}),re=I?.repository?.issues?.nodes?.filter(u=>u?.linkedBranches.totalCount==0);return(0,te.useEffect)(()=>{let u=I?.repository?.url,l=I?.repository?.defaultBranchRef?.target?.oid;u&&c("repoUrl",u),l&&c("oid",l)},[I?.repository?.url,I?.repository?.defaultBranchRef?.target?.oid]),(0,S.jsxs)(s.Form,{actions:(0,S.jsx)(s.ActionPanel,{children:(0,S.jsx)(s.Action.SubmitForm,{onSubmit:t,title:"Create Branch",icon:{source:"branch.svg",tintColor:s.Color.PrimaryText}})}),enableDrafts:!0,isLoading:a||T,children:[(0,S.jsx)(s.Form.Dropdown,{title:"Repository",isLoading:a,...r.repository,autoFocus:!0,storeValue:!0,children:e?.map(u=>(0,S.jsx)(s.Form.Dropdown.Item,{title:u.nameWithOwner,value:u.id,icon:{source:u.owner.avatarUrl,mask:s.Image.Mask.Circle}},u.id))}),(0,S.jsx)(s.Form.Separator,{}),(0,S.jsxs)(s.Form.Dropdown,{title:"Linked Issue",isLoading:T,...r.issue,info:"If you don't select an issue, a ref pointing to the last commit of the selected repository will be created instead of an issue branch",children:[(0,S.jsx)(s.Form.Dropdown.Item,{title:"No issue",value:""},"default"),re?.map(u=>u?(0,S.jsx)(s.Form.Dropdown.Item,{title:`#${u.number} ${u.title}`,value:u.id,...Q(u)},u?.id):null)]}),(0,S.jsx)(s.Form.TextField,{title:"Name",placeholder:p.issue?"Optional branch name (ie: my new branch)":"Branch name (ie: refs/heads/my_new_branch)",...r.name})]})}var vt=W(ae);0&&(module.exports={BranchForm});
