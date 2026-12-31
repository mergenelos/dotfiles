"use strict";var we=Object.create;var k=Object.defineProperty;var Oe=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var qe=Object.getPrototypeOf,Le=Object.prototype.hasOwnProperty;var Ve=(t,i)=>{for(var e in i)k(t,e,{get:i[e],enumerable:!0})},ae=(t,i,e,r)=>{if(i&&typeof i=="object"||typeof i=="function")for(let n of Be(i))!Le.call(t,n)&&n!==e&&k(t,n,{get:()=>i[n],enumerable:!(r=Oe(i,n))||r.enumerable});return t};var Ne=(t,i,e)=>(e=t!=null?we(qe(t)):{},ae(i||!t||!t.__esModule?k(e,"default",{value:t,enumerable:!0}):e,t)),Fe=t=>ae(k({},"__esModule",{value:!0}),t);var ua={};Ve(ua,{IssueForm:()=>he,default:()=>sa});module.exports=Fe(ua);var l=require("@raycast/api"),w=require("@raycast/utils"),ve=require("react");var pe=require("@octokit/rest"),le=require("@raycast/api"),ye=require("@raycast/utils"),ce=require("graphql-request");var s=Ne(require("graphql-tag")),q=s.default`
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
`,je=s.default`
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
  ${q}
`,f=s.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,L=s.default`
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
  ${f}
`,V=s.default`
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
  ${L}
  ${q}
  ${f}
`,ke=s.default`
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
  ${L}
  ${q}
  ${f}
`,re=s.default`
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
`,ne=s.default`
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
`,oe=s.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,ze=s.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,ie=s.default`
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
  ${L}
  ${ze}
`,K=s.default`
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
  ${q}
  ${L}
  ${f}
`,Ge=s.default`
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
  ${q}
  ${L}
  ${f}
`,He=s.default`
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
`,se=s.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Y=s.default`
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
`,Qe=s.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,$e=s.default`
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
`,We=s.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ke=s.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ye=s.default`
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
  ${je}
`,Xe=s.default`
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
`,Ze=s.default`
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
  ${f}
`,Je=s.default`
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
`,et=s.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${ke}
`,tt=s.default`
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
  ${V}
`,at=s.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${V}
`,rt=s.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,nt=s.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,ot=s.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,it=s.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,st=s.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ut=s.default`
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
  ${V}
`,pt=s.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${re}
`,lt=s.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${ne}
`,yt=s.default`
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
  ${re}
  ${ne}
`,ct=s.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${oe}
`,dt=s.default`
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
  ${oe}
`,St=s.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,It=s.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${ie}
`,bt=s.default`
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
  ${K}
`,gt=s.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ge}
`,Mt=s.default`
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
  ${f}
`,mt=s.default`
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
`,Rt=s.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${He}
`,At=s.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Pt=s.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Et=s.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ct=s.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,_t=s.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Dt=s.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ft=s.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Ut=s.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,xt=s.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,vt=s.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ht=s.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Tt=s.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,wt=s.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ot=s.default`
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
`,Bt=s.default`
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
  ${K}
`,qt=s.default`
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
  ${Y}
`,Lt=s.default`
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
  ${Y}
`,Vt=s.default`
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
`,Nt=s.default`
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
`,Ft=s.default`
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
  ${se}
  ${f}
`,jt=s.default`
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
  ${se}
`,kt=s.default`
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
  ${V}
`,zt=s.default`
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
  ${Qe}
`,Gt=s.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ht=s.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Qt=s.default`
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
  ${Y}
`,$t=s.default`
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
  ${f}
  ${ie}
`,Wt=s.default`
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
  ${f}
`,Kt=s.default`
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
`,Yt=s.default`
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
  ${K}
  ${V}
`,Xt=(t,i,e,r)=>t();function ue(t,i=Xt){return{createLinkedBranch(e,r,n){return i(a=>t.request({document:$e,variables:e,requestHeaders:{...r,...a},signal:n}),"createLinkedBranch","mutation",e)},createRef(e,r,n){return i(a=>t.request({document:We,variables:e,requestHeaders:{...r,...a},signal:n}),"createRef","mutation",e)},deleteLinkedBranch(e,r,n){return i(a=>t.request({document:Ke,variables:e,requestHeaders:{...r,...a},signal:n}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,n){return i(a=>t.request({document:Ye,variables:e,requestHeaders:{...r,...a},signal:n}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,n){return i(a=>t.request({document:Xe,variables:e,requestHeaders:{...r,...a},signal:n}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,n){return i(a=>t.request({document:Ze,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,n){return i(a=>t.request({document:Je,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,n){return i(a=>t.request({document:et,variables:e,requestHeaders:{...r,...a},signal:n}),"issueDetails","query",e)},searchIssues(e,r,n){return i(a=>t.request({document:tt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchIssues","query",e)},issueByNumber(e,r,n){return i(a=>t.request({document:at,variables:e,requestHeaders:{...r,...a},signal:n}),"issueByNumber","query",e)},closeIssue(e,r,n){return i(a=>t.request({document:rt,variables:e,requestHeaders:{...r,...a},signal:n}),"closeIssue","mutation",e)},reopenIssue(e,r,n){return i(a=>t.request({document:nt,variables:e,requestHeaders:{...r,...a},signal:n}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,n){return i(a=>t.request({document:ot,variables:e,requestHeaders:{...r,...a},signal:n}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,n){return i(a=>t.request({document:it,variables:e,requestHeaders:{...r,...a},signal:n}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,n){return i(a=>t.request({document:st,variables:e,requestHeaders:{...r,...a},signal:n}),"addIssueToProject","mutation",e)},createIssue(e,r,n){return i(a=>t.request({document:ut,variables:e,requestHeaders:{...r,...a},signal:n}),"createIssue","mutation",e)},searchIssueMentions(e,r,n){return i(a=>t.request({document:pt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,n){return i(a=>t.request({document:lt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,n){return i(a=>t.request({document:yt,variables:e,requestHeaders:{...r,...a},signal:n}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,n){return i(a=>t.request({document:ct,variables:e,requestHeaders:{...r,...a},signal:n}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,n){return i(a=>t.request({document:dt,variables:e,requestHeaders:{...r,...a},signal:n}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,n){return i(a=>t.request({document:St,variables:e,requestHeaders:{...r,...a},signal:n}),"changeProjectStatus","mutation",e)},projectDetails(e,r,n){return i(a=>t.request({document:It,variables:e,requestHeaders:{...r,...a},signal:n}),"projectDetails","query",e)},searchPullRequests(e,r,n){return i(a=>t.request({document:bt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchPullRequests","query",e)},pullRequestDetails(e,r,n){return i(a=>t.request({document:gt,variables:e,requestHeaders:{...r,...a},signal:n}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,n){return i(a=>t.request({document:Mt,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,n){return i(a=>t.request({document:mt,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,n){return i(a=>t.request({document:Rt,variables:e,requestHeaders:{...r,...a},signal:n}),"pullRequestCommits","query",e)},closePullRequest(e,r,n){return i(a=>t.request({document:At,variables:e,requestHeaders:{...r,...a},signal:n}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,n){return i(a=>t.request({document:Pt,variables:e,requestHeaders:{...r,...a},signal:n}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,n){return i(a=>t.request({document:Et,variables:e,requestHeaders:{...r,...a},signal:n}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,n){return i(a=>t.request({document:Ct,variables:e,requestHeaders:{...r,...a},signal:n}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,n){return i(a=>t.request({document:_t,variables:e,requestHeaders:{...r,...a},signal:n}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,n){return i(a=>t.request({document:Dt,variables:e,requestHeaders:{...r,...a},signal:n}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,n){return i(a=>t.request({document:ft,variables:e,requestHeaders:{...r,...a},signal:n}),"addPullRequestToProject","mutation",e)},requestReview(e,r,n){return i(a=>t.request({document:Ut,variables:e,requestHeaders:{...r,...a},signal:n}),"requestReview","mutation",e)},mergePullRequest(e,r,n){return i(a=>t.request({document:xt,variables:e,requestHeaders:{...r,...a},signal:n}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,n){return i(a=>t.request({document:vt,variables:e,requestHeaders:{...r,...a},signal:n}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,n){return i(a=>t.request({document:ht,variables:e,requestHeaders:{...r,...a},signal:n}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,n){return i(a=>t.request({document:Tt,variables:e,requestHeaders:{...r,...a},signal:n}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,n){return i(a=>t.request({document:wt,variables:e,requestHeaders:{...r,...a},signal:n}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,n){return i(a=>t.request({document:Ot,variables:e,requestHeaders:{...r,...a},signal:n}),"createPullRequest","mutation",e)},initPullRequest(e,r,n){return i(a=>t.request({document:Bt,variables:e,requestHeaders:{...r,...a},signal:n}),"initPullRequest","mutation",e)},searchRepositories(e,r,n){return i(a=>t.request({document:qt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchRepositories","query",e)},myLatestRepositories(e,r,n){return i(a=>t.request({document:Lt,variables:e,requestHeaders:{...r,...a},signal:n}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,n){return i(a=>t.request({document:Vt,variables:e,requestHeaders:{...r,...a},signal:n}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,n){return i(a=>t.request({document:Nt,variables:e,requestHeaders:{...r,...a},signal:n}),"commentsForPullRequest","query",e)},dataForRepository(e,r,n){return i(a=>t.request({document:Ft,variables:e,requestHeaders:{...r,...a},signal:n}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,n){return i(a=>t.request({document:jt,variables:e,requestHeaders:{...r,...a},signal:n}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,n){return i(a=>t.request({document:kt,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryIssues","query",e)},repositoryReleases(e,r,n){return i(a=>t.request({document:zt,variables:e,requestHeaders:{...r,...a},signal:n}),"repositoryReleases","query",e)},addStar(e,r,n){return i(a=>t.request({document:Gt,variables:e,requestHeaders:{...r,...a},signal:n}),"addStar","mutation",e)},removeStar(e,r,n){return i(a=>t.request({document:Ht,variables:e,requestHeaders:{...r,...a},signal:n}),"removeStar","mutation",e)},myStarredRepositories(e,r,n){return i(a=>t.request({document:Qt,variables:e,requestHeaders:{...r,...a},signal:n}),"myStarredRepositories","query",e)},getViewer(e,r,n){return i(a=>t.request({document:$t,variables:e,requestHeaders:{...r,...a},signal:n}),"getViewer","query",e)},getViewerStats(e,r,n){return i(a=>t.request({document:Wt,variables:e,requestHeaders:{...r,...a},signal:n}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,n){return i(a=>t.request({document:Kt,variables:e,requestHeaders:{...r,...a},signal:n}),"getViewerStatsDetails","query",e)},widgetItem(e,r,n){return i(a=>t.request({document:Yt,variables:e,requestHeaders:{...r,...a},signal:n}),"widgetItem","query",e)}}}var X=null,Z=null,de=null,Zt=(0,le.getPreferenceValues)();function Jt({token:t,type:i}){let e=i==="personal"?`token ${t}`:`bearer ${t}`;de=t,X=ue(new ce.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),Z=new pe.Octokit({auth:t})}var Se=ye.OAuthService.github({personalAccessToken:Zt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Jt});function _(){if(!X||!Z)throw new Error("GitHub clients not initialized");return{github:X,octokit:Z,token:de}}var R=require("@raycast/api"),Pe=require("@raycast/utils"),Ee=require("date-fns");var Ie=require("@raycast/api");var N=require("@raycast/api");function U(t){return t?{icon:{source:t.avatarUrl??N.Icon.Person,mask:N.Image.Mask.Circle},text:(t.name?t.name:t.login)??"-"}:{icon:N.Icon.Person,text:"Unknown"}}function z(t,i,{suffix:e="s",withNumber:r=!1}={}){let n=`${i}${t!==1?e:""}`;return r?`${t} ${n}`:n}var v=require("@raycast/api");function be(t){return t.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:v.Color.SecondaryText},text:"Closed as not planned",color:v.Color.Purple}:t.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:v.Color.Purple},text:"Closed as completed",color:v.Color.Purple}:t.closed?{icon:{source:"issue-closed.svg",tintColor:v.Color.Purple},text:"Closed",color:v.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:v.Color.Green},text:"Open",color:v.Color.Green}}function ge(t){return U(t.author)}var Me=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}];var me=require("@raycast/utils");function B(){let{github:t}=_(),{data:i}=(0,me.useCachedPromise)(async()=>(await t.getViewer()).viewer);return i}var o=require("@raycast/api"),G=require("@raycast/utils"),H=require("react");function P(t){return t?.response?.errors?t.response.errors[0].message:t instanceof Error?t.message:String(t)}var C=require("@raycast/api"),x=require("react/jsx-runtime"),Ae=({sortQuery:t,setSortQuery:i,data:e})=>i?(0,x.jsxs)(C.ActionPanel.Submenu,{title:"Sort by",icon:C.Icon.ArrowUp,shortcut:C.Keyboard.Shortcut.Common.Duplicate,children:[e.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,x.jsx)(Re,{title:r,value:n,sortQuery:t??"",setSortQuery:i},n||"relevance")),e.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,x.jsx)(C.ActionPanel.Section,{title:"Most Reactions",children:e.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,x.jsx)(Re,{title:r,value:n,sortQuery:t??"",setSortQuery:i},n))})]}):(0,x.jsx)(x.Fragment,{}),Re=({title:t,value:i,sortQuery:e,setSortQuery:r})=>(0,x.jsx)(C.Action,{title:t,icon:e===i?{source:C.Icon.CheckCircle,tintColor:C.Color.Green}:C.Icon.Circle,onAction:()=>r(i)});var y=require("react/jsx-runtime");function J({issue:t,mutateList:i,mutateDetail:e,children:r,setSortQuery:n,sortQuery:a}){let{github:S}=_(),I=B();async function p(){i&&await i(),e&&await e()}async function c(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Reopening issue #${t.number}`}),await S.reopenIssue({nodeId:t.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${t.number} is now open`})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed reopening issue",message:P(u)})}}async function E(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing issue #${t.number} as completed`}),await S.closeIssue({nodeId:t.id,stateReason:"COMPLETED"}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${t.number} closed as completed`})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed closing issue as completed",message:P(u)})}}async function M(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing issue #${t.number} as not planned`}),await S.closeIssue({nodeId:t.id,stateReason:"NOT_PLANNED"}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${t.number} closed as not planned`})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed closing issue as not planned",message:P(u)})}}async function m(u){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Assigning to me"});let d=t.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await S.changeIssueAssignees({issueId:t.id,assigneeIds:[...d,u]}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Assigned to me"})}catch(d){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed assigning to me",message:P(d)})}}async function O(u){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Un-assigning from me"});let d=t.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await S.changeIssueAssignees({issueId:t.id,assigneeIds:d?.filter(g=>g!==u)}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Un-assigned from me"})}catch(d){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed un-assigning from me",message:P(d)})}}async function Q(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Creating branch for issue #${t.number}`});let u=t.repository.defaultBranchRef?.target?.oid;if(!u)throw new Error("Repository default branch commit SHA is unavailable");let g=(await S.createLinkedBranch({input:{issueId:t.id,oid:u}})).createLinkedBranch?.linkedBranch?.ref?.name;await p(),g&&await(0,o.showToast)({style:o.Toast.Style.Success,title:`${g} is created`,primaryAction:{title:"Copy Branch Name",shortcut:o.Keyboard.Shortcut.Common.Copy,onAction:()=>o.Clipboard.copy(g)}})}catch(u){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed creating a branch",message:P(u)})}}async function $(u,d){if(await(0,o.confirmAlert)({icon:o.Icon.Trash,title:"Delete the branch",message:`${d} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:o.Alert.ActionStyle.Destructive}}))try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Deleting a branch"}),await S.deleteLinkedBranch({input:{linkedBranchId:u}}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Deleted the branch"})}catch(g){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed deleting the branch",message:P(g)})}}let W=U(I),j=t.assignees.nodes?.some(u=>u?.isViewer),h=t.linkedBranches?.nodes?.length?t.linkedBranches.nodes[0]:null;return(0,y.jsxs)(o.ActionPanel,{title:`#${t.number} in ${t.repository.nameWithOwner}`,children:[r,(0,y.jsx)(o.Action.OpenInBrowser,{url:t.url}),(0,y.jsxs)(o.ActionPanel.Section,{children:[I?(0,y.jsx)(o.Action,{title:j?"Unassign from Me":"Assign to Me",icon:W.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>j?O(I.id):m(I.id)}):null,(0,y.jsx)(ea,{issue:t,mutate:p}),(0,y.jsx)(ta,{issue:t,mutate:p}),h?null:(0,y.jsx)(o.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>Q()}),(0,y.jsx)(aa,{issue:t,mutate:p})]}),(0,y.jsx)(o.ActionPanel.Section,{children:t.closed?(0,y.jsx)(o.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:o.Color.Green},onAction:c}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(o.Action,{title:"Close Issue as Completed",style:o.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:o.Color.Red},onAction:E}),(0,y.jsx)(o.Action,{title:"Close Issue as Not Planned",style:o.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:o.Color.Red},onAction:M}),h?(0,y.jsx)(o.Action,{title:"Delete Issue Branch",style:o.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:o.Color.Red},onAction:()=>$(h?.id||"",h.ref?.name??"")}):null]})}),(0,y.jsxs)(o.ActionPanel.Section,{children:[(0,y.jsx)(o.Action.CopyToClipboard,{content:t.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,y.jsx)(o.Action.CopyToClipboard,{content:t.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,y.jsx)(o.Action.CopyToClipboard,{content:t.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,y.jsx)(o.Action.CopyToClipboard,{content:`[${t.title}](${t.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),h?.ref?.name?(0,y.jsx)(o.Action.CopyToClipboard,{content:h.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,y.jsxs)(o.ActionPanel.Section,{children:[(0,y.jsx)(Ae,{data:Me,sortQuery:a,setSortQuery:n}),(0,y.jsx)(o.Action,{icon:o.Icon.ArrowClockwise,title:"Refresh",onAction:p,shortcut:o.Keyboard.Shortcut.Common.Refresh})]})]})}function ea({issue:t,mutate:i}){let{github:e}=_(),[r,n]=(0,H.useState)(!1),{data:a,isLoading:S}=(0,G.useCachedPromise)(async p=>e.repositoryCollaboratorsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function I({id:p,text:c}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding assignee",message:c});let E=a?.repository?.issue?.assignees.nodes?.filter(M=>!!M).map(M=>M?.id)??[];await e.changeIssueAssignees({issueId:t.id,assigneeIds:[...E,p]}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added assignee",message:c})}catch(E){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding assignee",message:P(E)})}}return(0,y.jsx)(o.ActionPanel.Submenu,{title:"Add Assignee",icon:o.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:S?(0,y.jsx)(o.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(p=>{if(!p)return null;let c=U(p);return(0,y.jsx)(o.Action,{title:c.text,icon:c.icon,onAction:()=>I({id:p.id,text:c.text})},p.id)})})}function ta({issue:t,mutate:i}){let{github:e}=_(),[r,n]=(0,H.useState)(!1),{data:a,isLoading:S}=(0,G.useCachedPromise)(async p=>e.repositoryProjectsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function I({id:p,text:c}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding to project",message:c}),await e.addIssueToProject({issueId:t.id,projectId:p}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added to project",message:c})}catch(E){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding to project",message:P(E)})}}return(0,y.jsx)(o.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:S?(0,y.jsx)(o.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(p=>p?(0,y.jsx)(o.Action,{title:p.title,onAction:()=>I({id:p.id,text:p.title})},p.id):null)})}function aa({issue:t,mutate:i}){let{github:e}=_(),[r,n]=(0,H.useState)(!1),{data:a,isLoading:S}=(0,G.useCachedPromise)(async c=>e.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[t],{execute:r});async function I(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Removing milestone"}),await e.changeIssueMilestone({issueId:t.id,milestoneId:null}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed removing milestone",message:P(c)})}}async function p({id:c,text:E}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Setting milestone",message:E}),await e.changeIssueMilestone({issueId:t.id,milestoneId:c}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Milestone set",message:E})}catch(M){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed setting milestone",message:P(M)})}}return(0,y.jsx)(o.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:S?(0,y.jsx)(o.Action,{title:"Loading\u2026"}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(o.Action,{title:"No Milestone",onAction:()=>I()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,y.jsx)(o.Action,{title:c.title,onAction:()=>p({id:c.id,text:c.title}),autoFocus:t.milestone?.id===c.id},c.id):null)]})})}var A=require("react/jsx-runtime");function ee({initialIssue:t,mutateList:i,isRoot:e=!1}){let{github:r}=_(),n=B(),{data:a,isLoading:S,mutate:I}=(0,Pe.useCachedPromise)(async m=>(await r.issueDetails({nodeId:m})).node,[t.id],{initialData:t}),p=`# ${a.title}`;a?.body&&(p+=`

${a.body}`);let c=be(a),E=ge(a),M=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,A.jsx)(R.Detail,{isLoading:S,markdown:p,navigationTitle:e?void 0:`#${a.number}`,metadata:(0,A.jsxs)(R.Detail.Metadata,{children:[(0,A.jsx)(R.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,A.jsx)(R.Detail.Metadata.TagList,{title:"Status",children:(0,A.jsx)(R.Detail.Metadata.TagList.Item,{...c})}),M?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:R.Color.PrimaryText},text:M}):null,a.updatedAt?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Updated",text:(0,Ee.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,A.jsx)(R.Detail.Metadata.Label,{title:"Author",...E}),a.assignees&&a.assignees.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:z(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(m=>{if(!m)return null;let O=U(m);return(0,A.jsx)(R.Detail.Metadata.TagList.Item,{...O},m.id)})}):null,a.labels&&a.labels.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:z(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(m=>m?(0,A.jsx)(R.Detail.Metadata.TagList.Item,{text:m.name,color:m.color},m.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:z(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(m=>m?(0,A.jsx)(R.Detail.Metadata.TagList.Item,{text:m.title},m.id):null)}):null,a.milestone?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,A.jsx)(J,{issue:a,viewer:n,mutateList:i,mutateDetail:I})})}var Ce=require("@raycast/utils");var _e=(0,Ce.withAccessToken)(Se);var Ue=require("@raycast/utils");var te=require("node:child_process");var fe=require("node:util"),D=require("@raycast/api"),ra=require("@raycast/utils");var Rr=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:D.Color.PrimaryText},shortcut:D.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:D.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:D.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:D.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:D.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:D.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:D.Color.PrimaryText}}];var na=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],oa=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],ia=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Ar=na[0].value,Pr=oa[0].value,Er=ia[0].value;var Cr=(0,fe.promisify)(te.execFile);var F="\x1B",De="\x07",_r=new RegExp(`${F}][^${De}${F}]*(?:${De}|${F}\\\\)`,"g"),Dr=new RegExp(`${F}\\[[0-9;?]*[A-Za-z]`,"g"),fr=new RegExp(`${F}\\([0-9A-Za-z]`,"g");function xe(){let{github:t}=_(),r=["user:@me",...B()?.organizations?.nodes?.flatMap(n=>n?.login?[`org:${n.login}`]:[])??[]].join(" ");return(0,Ue.useCachedPromise)(async n=>{let S=(await Promise.allSettled(n.split(" ").map(I=>t.searchRepositories({query:`${I} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(I=>I.status==="fulfilled"?I.value.search.nodes:[]);return[...new Map(S.map(I=>[I.id,I])).values()].sort((I,p)=>new Date(p.updatedAt).getTime()-new Date(I.updatedAt).getTime())},[r])}var b=require("react/jsx-runtime");function he({draftValues:t}){let{push:i}=(0,l.useNavigation)(),{data:e}=xe(),{github:r}=_(),{openInBrowserAfterCreate:n}=(0,l.getPreferenceValues)(),{handleSubmit:a,itemProps:S,values:I,setValue:p,reset:c,focus:E}=(0,w.useForm)({async onSubmit(u){let d=await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Creating issue"});try{let T=(await r.createIssue({repositoryId:u.repository,title:u.title,body:u.description,assigneeIds:u.assignees,labelIds:u.labels,milestoneId:u.milestone||null,issueTypeId:u.issueType||null}))?.createIssue?.issue;if(T&&(await Promise.all(u.projects.map(Te=>r.addIssueToProject({issueId:T.id,projectId:Te}))),d.style=l.Toast.Style.Success,d.title="Created issue",d.primaryAction={title:"Open Issue",shortcut:l.Keyboard.Shortcut.Common.OpenWith,onAction:()=>i((0,b.jsx)(ee,{initialIssue:T}))},d.secondaryAction={title:"Copy URL",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(T.url)},n))try{await(0,l.open)(T.url)}catch{}c({title:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:"",issueType:""}),E("repository")}catch(g){d.style=l.Toast.Style.Failure,d.title="Failed creating issue",d.message=P(g)}},initialValues:{repository:t?.repository??"",title:t?.title??"",description:t?.description??"",reviewers:t?.reviewers??[],assignees:t?.assignees??[],labels:t?.labels??[],projects:t?.projects??[],milestone:t?.milestone??"",issueType:t?.issueType??""},validation:{repository:w.FormValidation.Required,title:w.FormValidation.Required}}),{data:M}=(0,w.useCachedPromise)(u=>{let d=e?.find(g=>g.id===u);return d?r.dataForRepository({owner:d.owner.login,name:d.name}):Promise.resolve(null)},[I.repository],{execute:!!I.repository}),m=M?.repository?.collaborators?.nodes,O=M?.repository?.labels?.nodes,Q=M?.repository?.projectsV2?.nodes??[],$=M?.repository?.owner?.__typename==="Organization"?M.repository.owner.projectsV2?.nodes??[]:[],W=[...Q,...$].filter((u,d,g)=>u?g.findIndex(T=>T?.id===u.id)===d:!1),j=M?.repository?.milestones?.nodes,h=M?.repository?.issueTypes?.nodes?.filter(u=>u&&u.isEnabled);return(0,ve.useEffect)(()=>{p("description",""),p("assignees",[]),p("labels",[]),p("projects",[]),p("milestone",""),p("issueType","")},[I.repository]),(0,b.jsxs)(l.Form,{actions:(0,b.jsx)(l.ActionPanel,{children:(0,b.jsx)(l.Action.SubmitForm,{onSubmit:a,title:"Create Issue"})}),enableDrafts:!0,children:[(0,b.jsx)(l.Form.Dropdown,{...S.repository,title:"Repository",storeValue:!0,children:e?.map(u=>(0,b.jsx)(l.Form.Dropdown.Item,{title:u.nameWithOwner,value:u.id,icon:{source:u.owner.avatarUrl,mask:l.Image.Mask.Circle}},u.id))}),(0,b.jsx)(l.Form.Separator,{}),(0,b.jsx)(l.Form.TextField,{...S.title,title:"Title",placeholder:"Issue title"}),(0,b.jsx)(l.Form.TextArea,{...S.description,placeholder:"Issue description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,b.jsx)(l.Form.TagPicker,{...S.assignees,title:"Assignees",children:m?.map(u=>{if(!u)return null;let d=U(u);return(0,b.jsx)(l.Form.TagPicker.Item,{icon:d.icon,title:d.text,value:u.id},u.id)})}),(0,b.jsx)(l.Form.TagPicker,{...S.labels,title:"Labels",children:O?.map(u=>u?(0,b.jsx)(l.Form.TagPicker.Item,{title:u.name,value:u.id,icon:{source:l.Icon.Dot,tintColor:u.color}},u.id):null)}),(0,b.jsx)(l.Form.TagPicker,{...S.projects,title:"Projects",children:W?.map(u=>u?(0,b.jsx)(l.Form.TagPicker.Item,{title:u.title,value:u.id},u.id):null)}),(0,b.jsxs)(l.Form.Dropdown,{...S.issueType,title:"Issue Type",children:[(0,b.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),h?.map(u=>u?(0,b.jsx)(l.Form.Dropdown.Item,{icon:{source:l.Icon.Dot,tintColor:u.color},title:u.name,value:u.id},u.id):null)]}),(0,b.jsxs)(l.Form.Dropdown,{...S.milestone,title:"Milestone",children:[(0,b.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),j?.map(u=>u?(0,b.jsx)(l.Form.Dropdown.Item,{title:u.title,value:u.id},u.id):null)]})]})}var sa=_e(he);0&&(module.exports={IssueForm});
