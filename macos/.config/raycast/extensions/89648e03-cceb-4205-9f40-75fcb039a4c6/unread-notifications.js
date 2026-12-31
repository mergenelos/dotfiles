"use strict";var se=Object.create;var _=Object.defineProperty;var pe=Object.getOwnPropertyDescriptor;var le=Object.getOwnPropertyNames;var ye=Object.getPrototypeOf,ce=Object.prototype.hasOwnProperty;var Se=(t,o)=>{for(var e in o)_(t,e,{get:o[e],enumerable:!0})},h=(t,o,e,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of le(o))!ce.call(t,a)&&a!==e&&_(t,a,{get:()=>o[a],enumerable:!(r=pe(o,a))||r.enumerable});return t};var B=(t,o,e)=>(e=t!=null?se(ye(t)):{},h(o||!t||!t.__esModule?_(e,"default",{value:t,enumerable:!0}):e,t)),de=t=>h(_({},"__esModule",{value:!0}),t);var Vt={};Se(Vt,{default:()=>Ot});module.exports=de(Vt);var u=require("@raycast/api"),D=require("@raycast/utils"),ne=require("react");var j=require("@octokit/rest"),F=require("@raycast/api"),k=require("@raycast/utils"),z=require("graphql-request");var i=B(require("graphql-tag")),A=i.default`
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
`,be=i.default`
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
  ${A}
`,S=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,P=i.default`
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
`,E=i.default`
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
  ${P}
  ${A}
  ${S}
`,Ie=i.default`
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
  ${P}
  ${A}
  ${S}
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
`,V=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Me=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,q=i.default`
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
  ${P}
  ${Me}
`,U=i.default`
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
  ${A}
  ${P}
  ${S}
`,ge=i.default`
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
  ${A}
  ${P}
  ${S}
`,me=i.default`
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
`,N=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,x=i.default`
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
`,Re=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ae=i.default`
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
`,Pe=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ee=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ce=i.default`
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
  ${be}
`,_e=i.default`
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
`,De=i.default`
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
`,Ue=i.default`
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
`,xe=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ie}
`,fe=i.default`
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
  ${E}
`,ve=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${E}
`,Te=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,he=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Be=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,we=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Oe=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Ve=i.default`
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
  ${E}
`,qe=i.default`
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
`,Ne=i.default`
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
`,Le=i.default`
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
`,je=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${V}
`,Fe=i.default`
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
  ${V}
`,ke=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,ze=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${q}
`,Ge=i.default`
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
  ${U}
`,He=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${ge}
`,Qe=i.default`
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
`,$e=i.default`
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
`,We=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${me}
`,Ke=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ye=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Xe=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Je=i.default`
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
`,et=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,tt=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,at=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,rt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,nt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ot=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,it=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,ut=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,st=i.default`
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
`,pt=i.default`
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
  ${U}
`,lt=i.default`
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
  ${x}
`,yt=i.default`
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
  ${x}
`,ct=i.default`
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
`,St=i.default`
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
`,dt=i.default`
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
  ${N}
  ${S}
`,bt=i.default`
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
  ${N}
`,It=i.default`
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
  ${E}
`,Mt=i.default`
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
  ${Re}
`,gt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,mt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Rt=i.default`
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
  ${x}
`,At=i.default`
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
  ${q}
`,Pt=i.default`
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
`,Et=i.default`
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
`,Ct=i.default`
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
  ${U}
  ${E}
`,_t=(t,o,e,r)=>t();function L(t,o=_t){return{createLinkedBranch(e,r,a){return o(n=>t.request({document:Ae,variables:e,requestHeaders:{...r,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,r,a){return o(n=>t.request({document:Pe,variables:e,requestHeaders:{...r,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,r,a){return o(n=>t.request({document:Ee,variables:e,requestHeaders:{...r,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,a){return o(n=>t.request({document:Ce,variables:e,requestHeaders:{...r,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,a){return o(n=>t.request({document:_e,variables:e,requestHeaders:{...r,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,a){return o(n=>t.request({document:De,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,a){return o(n=>t.request({document:Ue,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,a){return o(n=>t.request({document:xe,variables:e,requestHeaders:{...r,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,r,a){return o(n=>t.request({document:fe,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,r,a){return o(n=>t.request({document:ve,variables:e,requestHeaders:{...r,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,r,a){return o(n=>t.request({document:Te,variables:e,requestHeaders:{...r,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,r,a){return o(n=>t.request({document:he,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,a){return o(n=>t.request({document:Be,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,a){return o(n=>t.request({document:we,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,a){return o(n=>t.request({document:Oe,variables:e,requestHeaders:{...r,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,r,a){return o(n=>t.request({document:Ve,variables:e,requestHeaders:{...r,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,r,a){return o(n=>t.request({document:qe,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,a){return o(n=>t.request({document:Ne,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,a){return o(n=>t.request({document:Le,variables:e,requestHeaders:{...r,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,a){return o(n=>t.request({document:je,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,a){return o(n=>t.request({document:Fe,variables:e,requestHeaders:{...r,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,a){return o(n=>t.request({document:ke,variables:e,requestHeaders:{...r,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,r,a){return o(n=>t.request({document:ze,variables:e,requestHeaders:{...r,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,r,a){return o(n=>t.request({document:Ge,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,r,a){return o(n=>t.request({document:He,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,a){return o(n=>t.request({document:Qe,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,a){return o(n=>t.request({document:$e,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,a){return o(n=>t.request({document:We,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,r,a){return o(n=>t.request({document:Ke,variables:e,requestHeaders:{...r,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,a){return o(n=>t.request({document:Ye,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,a){return o(n=>t.request({document:Xe,variables:e,requestHeaders:{...r,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,a){return o(n=>t.request({document:Je,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,a){return o(n=>t.request({document:Ze,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,a){return o(n=>t.request({document:et,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,a){return o(n=>t.request({document:tt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,r,a){return o(n=>t.request({document:at,variables:e,requestHeaders:{...r,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,r,a){return o(n=>t.request({document:rt,variables:e,requestHeaders:{...r,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,a){return o(n=>t.request({document:nt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,a){return o(n=>t.request({document:ot,variables:e,requestHeaders:{...r,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,a){return o(n=>t.request({document:it,variables:e,requestHeaders:{...r,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,a){return o(n=>t.request({document:ut,variables:e,requestHeaders:{...r,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,a){return o(n=>t.request({document:st,variables:e,requestHeaders:{...r,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,r,a){return o(n=>t.request({document:pt,variables:e,requestHeaders:{...r,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,r,a){return o(n=>t.request({document:lt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,r,a){return o(n=>t.request({document:yt,variables:e,requestHeaders:{...r,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,a){return o(n=>t.request({document:ct,variables:e,requestHeaders:{...r,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,a){return o(n=>t.request({document:St,variables:e,requestHeaders:{...r,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,r,a){return o(n=>t.request({document:dt,variables:e,requestHeaders:{...r,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,a){return o(n=>t.request({document:bt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,a){return o(n=>t.request({document:It,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,r,a){return o(n=>t.request({document:Mt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,r,a){return o(n=>t.request({document:gt,variables:e,requestHeaders:{...r,...n},signal:a}),"addStar","mutation",e)},removeStar(e,r,a){return o(n=>t.request({document:mt,variables:e,requestHeaders:{...r,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,r,a){return o(n=>t.request({document:Rt,variables:e,requestHeaders:{...r,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,r,a){return o(n=>t.request({document:At,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,r,a){return o(n=>t.request({document:Pt,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,a){return o(n=>t.request({document:Et,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStatsDetails","query",e)},widgetItem(e,r,a){return o(n=>t.request({document:Ct,variables:e,requestHeaders:{...r,...n},signal:a}),"widgetItem","query",e)}}}var f=null,v=null,G=null,Dt=(0,F.getPreferenceValues)();function Ut({token:t,type:o}){let e=o==="personal"?`token ${t}`:`bearer ${t}`;G=t,f=L(new z.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),v=new j.Octokit({auth:t})}var H=k.OAuthService.github({personalAccessToken:Dt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Ut});function I(){if(!f||!v)throw new Error("GitHub clients not initialized");return{github:f,octokit:v,token:G}}var M=require("@raycast/api"),xt=B(require("react")),$=require("react/jsx-runtime");function Q(t){let o=t.min||1,e=t.max||100,r=t.default||10,n=(0,M.getPreferenceValues)()[t.name]||"",d=Number(n);return isNaN(d)||d<o||d>e?r:d}var p=require("@raycast/api"),W=require("date-fns");function ft(t,o){return`notification_referrer_id=${Buffer.from(`018:NotificationThread${t}:${o}`).toString("base64")}`}function C(t,o,e,r=""){let a=t.replace("api.github.com/repos","github.com");if(a.indexOf("/pulls/")!==-1&&(a=a.replace("/pulls/","/pull/")),a.indexOf("/releases/")!==-1&&(a=a.replace("/repos",""),a=a.substring(0,a.lastIndexOf("/"))),e){let n=ft(o,e);return`${a}?${n}${r}`}return a}var vt=t=>t?/comments\/(?<id>\d+)/g.exec(t)?.groups?.id:void 0;async function K(t,o){if(t.subject.url){let e=vt(t.subject.latest_comment_url);return C(t.subject.url,t.id,o,e?"#issuecomment-"+e:void 0)}else{if(t.subject.type==="CheckSuite")return C(`${t.repository.html_url}/actions`,t.id,o);if(t.subject.type==="Discussion"){let e=null;try{e=await Bt(t)}catch(r){console.error("Failed to get discussion number",r)}return C(`${t.repository.html_url}/discussions/${e??""}`,t.id,o)}else{if(t.subject.type==="RepositoryInvitation")return`${t.repository.html_url}/invitations`;if(t.subject.type==="RepositoryVulnerabilityAlert")return C(`${t.repository.html_url}/security/dependabot`,t.id,o)}}return C(t.repository.html_url,t.id,o)}async function Y(t){try{if(t.subject.type==="PullRequest"){let{octokit:e}=I(),r=await e.pulls.get({owner:t.repository.owner.login,repo:t.repository.name,pull_number:parseInt(t.subject.url.split("/").at(-1))});return r.data.merged?{value:{source:"pull-request-merged.svg",tintColor:p.Color.Purple},tooltip:"Merged"}:r.data.state==="closed"?{value:{source:"pull-request-closed.svg",tintColor:p.Color.Red},tooltip:"Closed"}:r.data.draft?{value:{source:"pull-request-draft.svg",tintColor:p.Color.SecondaryText},tooltip:"Draft"}:{value:{source:"pull-request-open.svg",tintColor:p.Color.Green},tooltip:"Open"}}if(t.subject.type==="Issue"){let{octokit:e}=I(),r=await e.rest.issues.get({owner:t.repository.owner.login,repo:t.repository.name,issue_number:parseInt(t.subject.url.split("/").at(-1))});return r.data.state==="closed"?r.data.state_reason==="completed"?{value:{source:"issue-closed.svg",tintColor:p.Color.Purple},tooltip:"Closed as completed"}:r.data.state_reason==="not_planned"?{value:{source:"skip.svg",tintColor:p.Color.SecondaryText},tooltip:"Closed as not planned"}:{value:{source:"issue-closed.svg",tintColor:p.Color.Purple},tooltip:"Closed"}:{value:{source:"issue-open.svg",tintColor:p.Color.Green},tooltip:"Open"}}let o;switch(t.subject.type){case"Commit":o={value:{source:"commit.svg"},tooltip:"Commit"};break;case"Release":o={value:{source:"tag.svg",tintColor:p.Color.Blue},tooltip:"Release"};break;case"CheckSuite":o={value:t.subject.title.match(/(succeeded)/i)?{source:p.Icon.CheckCircle,tintColor:p.Color.Green}:t.subject.title.match(/(failed)/i)?{source:p.Icon.XMarkCircle,tintColor:p.Color.Red}:t.subject.title.match(/(skipped|cancelled)/i)?{source:"skip.svg",tintColor:p.Color.SecondaryText}:{source:p.Icon.QuestionMarkCircle,tintColor:p.Color.SecondaryText},tooltip:"Workflow Run"};break;case"Discussion":o={value:{source:"comment-discussion.svg"},tooltip:"Comment"};break;case"RepositoryInvitation":o={value:{source:"mail.svg"},tooltip:"Repository Invitation"};break;case"RepositoryVulnerabilityAlert":o={value:{source:"alert.svg"},tooltip:"Repository} Vulnerability Alert"};break;default:o={value:{source:p.Icon.Circle},tooltip:"Unknown"};break}return o.tooltip=`Subject type: ${o.tooltip}`,o}catch{return{value:{source:p.Icon.Warning,tintColor:p.Color.Red},tooltip:"Could not load icon"}}}function X(t){let o=Tt(t),e=ht(t);return e?`${e} \uFF65 ${t.repository.full_name} \uFF65 ${o}`:`${t.repository.full_name} \uFF65 ${o}`}function Tt(t){switch(t.reason){case"assign":return"Assigned";case"author":return"Author";case"comment":return"Commented";case"ci_activity":return"CI Activity";case"invitation":return"Invited";case"manual":return"Subscribed";case"mention":return"Mentioned";case"review_requested":return"Review Requested";case"security_alert":return"Security Alert";case"state_change":return"Changed";case"subscribed":return"Watching";case"team_mention":return"Team Mentioned";default:return""}}function ht(t){if(t.subject.type!=="Issue"&&t.subject.type!=="PullRequest")return;let o=t.subject.url?.split("/").at(-1);return o?`#${o}`:void 0}function J(t){return`Updated: ${(0,W.format)(t,"EEEE d MMMM yyyy 'at' HH:mm")}`}function T(t=!1){return{source:t?"github-unread.svg":"github.svg",tintColor:p.Color.PrimaryText}}async function Bt(t){let{github:o}=I(),e=t.repository.full_name,r=t.updated_at.split("T")[0],a=t.subject.title;return(await o.getGitHubDiscussionNumber({filter:`repo:${e} updated:>=${r} in:title ${a}`}))?.search?.nodes?.[0]?.number??null}var Z=require("@raycast/utils");var ee=(0,Z.withAccessToken)(H);var te=require("@raycast/utils");function ae(){let{github:t}=I(),{data:o}=(0,te.useCachedPromise)(async()=>(await t.getViewer()).viewer);return o}var l=require("react/jsx-runtime"),g=(0,u.getPreferenceValues)();async function re(){try{await(0,u.launchCommand)({name:"notifications",type:u.LaunchType.UserInitiated})}catch(t){await(0,D.showFailureToast)(t,{title:"Could not open Notifications"})}}function wt(){let{octokit:t}=I(),o=ae(),e=(0,ne.useMemo)(()=>g.repositoryList?g.repositoryList.split(",").map(s=>s.trim()).filter(s=>s.length>0):[],[g.repositoryList]),r=Math.floor(Q({name:"maxitems"})),{data:a,isLoading:n,mutate:d}=(0,D.useCachedPromise)(async()=>{let y=await t.paginate(t.activity.listNotificationsForAuthenticatedUser,{per_page:50});return g.repositoryFilterMode!=="all"&&e.length>0&&(g.repositoryFilterMode==="include"?y=y.filter(c=>e.some(b=>b.toLowerCase()===c.repository.full_name.toLowerCase())):y=y.filter(c=>!e.some(b=>b.toLowerCase()===c.repository.full_name.toLowerCase()))),[...await Promise.all(y.slice(0,r).map(async c=>{let b=await Y(c);return{...c,icon:b}})),...y.slice(r)]}),R=a&&a.length>0;async function oe(){try{await d(t.activity.markNotificationsAsRead(),{optimisticUpdate(){return[]}}),(0,u.showToast)({style:u.Toast.Style.Success,title:"Marked all notifications as read"})}catch{(0,u.showToast)({style:u.Toast.Style.Failure,title:"Could not mark all notifications as read"})}}async function ie(s){try{await d((async()=>{s.subject.type==="RepositoryInvitation"?(0,u.open)(`${s.repository.html_url}/invitations`):(await(0,u.open)(await K(s,o?.id)),await t.activity.markThreadAsRead({thread_id:parseInt(s.id)}))})(),{optimisticUpdate(m){return m?.filter(c=>c.id!==s.id)??[]}})}catch{(0,u.showToast)({style:u.Toast.Style.Failure,title:"Could not open notification"})}}async function ue(s){try{await d(t.activity.markThreadAsRead({thread_id:parseInt(s.id)}),{optimisticUpdate(y){return y?.filter(m=>m.id!==s.id)??[]}})}catch{(0,u.showToast)({style:u.Toast.Style.Failure,title:"Could not mark notification as read"})}}return!g.alwaysShow&&!n&&a&&a.length===0?null:(0,l.jsxs)(u.MenuBarExtra,{icon:T(R),title:g.showUnreadCount&&R?String(a.length):void 0,isLoading:n,children:[(0,l.jsx)(u.MenuBarExtra.Item,{icon:T(),title:"Open GitHub Notifications",shortcut:u.Keyboard.Shortcut.Common.Open,onAction:()=>(0,u.open)("https://github.com/notifications")}),(0,l.jsxs)(u.MenuBarExtra.Section,{children:[R?a.slice(0,r).map(s=>{let y=s.subject.title,m=new Date(s.updated_at),c=J(m),b=s.icon?{...s.icon.value,tintColor:s.icon.value.tintColor??u.Color.PrimaryText}:{source:u.Icon.Bell,tintColor:u.Color.PrimaryText};return(0,l.jsx)(u.MenuBarExtra.Item,{icon:b,title:y,subtitle:X(s),tooltip:c,onAction:()=>ie(s),alternate:(0,l.jsx)(u.MenuBarExtra.Item,{icon:b,title:y,subtitle:"Mark as Read",tooltip:c,onAction:()=>ue(s)})},s.id)}):(0,l.jsx)(u.MenuBarExtra.Item,{title:"No Unread Notifications"}),R&&a.length>r?(0,l.jsx)(u.MenuBarExtra.Item,{title:`... ${a.length-r} more`,onAction:re}):null]}),(0,l.jsxs)(u.MenuBarExtra.Section,{children:[R?(0,l.jsx)(u.MenuBarExtra.Item,{title:"Mark All as Read",icon:u.Icon.Checkmark,shortcut:{macOS:{modifiers:["cmd"],key:"i"},Windows:{modifiers:["ctrl"],key:"i"}},onAction:oe}):null,(0,l.jsx)(u.MenuBarExtra.Item,{title:"View All Notifications",icon:u.Icon.Eye,shortcut:u.Keyboard.Shortcut.Common.OpenWith,onAction:re}),(0,l.jsx)(u.MenuBarExtra.Item,{title:"Configure Command",icon:u.Icon.Gear,shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},onAction:u.openCommandPreferences,alternate:(0,l.jsx)(u.MenuBarExtra.Item,{title:"Configure Extension",icon:u.Icon.Gear,onAction:u.openExtensionPreferences})})]})]})}var Ot=ee(wt);
