"use strict";var Ee=Object.create;var B=Object.defineProperty;var Ce=Object.getOwnPropertyDescriptor;var _e=Object.getOwnPropertyNames;var De=Object.getPrototypeOf,Ue=Object.prototype.hasOwnProperty;var fe=(t,o)=>{for(var e in o)B(t,e,{get:o[e],enumerable:!0})},K=(t,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let r of _e(o))!Ue.call(t,r)&&r!==e&&B(t,r,{get:()=>o[r],enumerable:!(a=Ce(o,r))||a.enumerable});return t};var xe=(t,o,e)=>(e=t!=null?Ee(De(t)):{},K(o||!t||!t.__esModule?B(e,"default",{value:t,enumerable:!0}):e,t)),ve=t=>K(B({},"__esModule",{value:!0}),t);var Xt={};fe(Xt,{default:()=>Yt});module.exports=ve(Xt);var l=require("@raycast/api"),C=require("react");var u=require("@raycast/api");function O(t){return t?.response?.errors?t.response.errors[0].message:t instanceof Error?t.message:String(t)}var de=require("@raycast/utils");var ae=require("@octokit/rest"),re=require("@raycast/api"),ne=require("@raycast/utils"),oe=require("graphql-request");var i=xe(require("graphql-tag")),D=i.default`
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
`,Te=i.default`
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
  ${D}
`,g=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,U=i.default`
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
  ${g}
`,f=i.default`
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
  ${U}
  ${D}
  ${g}
`,he=i.default`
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
  ${U}
  ${D}
  ${g}
`,Y=i.default`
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
`,X=i.default`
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
`,Z=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,we=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,J=i.default`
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
  ${U}
  ${we}
`,j=i.default`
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
  ${D}
  ${U}
  ${g}
`,Be=i.default`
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
  ${D}
  ${U}
  ${g}
`,Oe=i.default`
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
`,ee=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,k=i.default`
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
`,qe=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ve=i.default`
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
`,Le=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ne=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Fe=i.default`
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
  ${Te}
`,je=i.default`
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
`,ke=i.default`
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
  ${g}
`,ze=i.default`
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
`,Ge=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${he}
`,He=i.default`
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
  ${f}
`,Qe=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${f}
`,$e=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,We=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Ke=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ye=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Xe=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Ze=i.default`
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
  ${f}
`,Je=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Y}
`,et=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${X}
`,tt=i.default`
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
  ${Y}
  ${X}
`,at=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Z}
`,rt=i.default`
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
  ${Z}
`,nt=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,ot=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${J}
`,it=i.default`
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
  ${j}
`,st=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Be}
`,ut=i.default`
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
  ${g}
`,pt=i.default`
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
`,lt=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Oe}
`,yt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ct=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,St=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,dt=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,It=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,bt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,gt=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Mt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,mt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Rt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,At=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Pt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Et=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ct=i.default`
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
`,_t=i.default`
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
  ${j}
`,Dt=i.default`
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
  ${k}
`,Ut=i.default`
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
  ${k}
`,ft=i.default`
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
`,xt=i.default`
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
`,vt=i.default`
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
  ${ee}
  ${g}
`,Tt=i.default`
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
  ${ee}
`,ht=i.default`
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
  ${f}
`,wt=i.default`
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
  ${qe}
`,Bt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ot=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,qt=i.default`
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
  ${k}
`,Vt=i.default`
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
  ${g}
  ${J}
`,Lt=i.default`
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
  ${g}
`,Nt=i.default`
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
`,Ft=i.default`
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
  ${j}
  ${f}
`,jt=(t,o,e,a)=>t();function te(t,o=jt){return{createLinkedBranch(e,a,r){return o(n=>t.request({document:Ve,variables:e,requestHeaders:{...a,...n},signal:r}),"createLinkedBranch","mutation",e)},createRef(e,a,r){return o(n=>t.request({document:Le,variables:e,requestHeaders:{...a,...n},signal:r}),"createRef","mutation",e)},deleteLinkedBranch(e,a,r){return o(n=>t.request({document:Ne,variables:e,requestHeaders:{...a,...n},signal:r}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,a,r){return o(n=>t.request({document:Fe,variables:e,requestHeaders:{...a,...n},signal:r}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,a,r){return o(n=>t.request({document:je,variables:e,requestHeaders:{...a,...n},signal:r}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,a,r){return o(n=>t.request({document:ke,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,a,r){return o(n=>t.request({document:ze,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryProjectsForIssues","query",e)},issueDetails(e,a,r){return o(n=>t.request({document:Ge,variables:e,requestHeaders:{...a,...n},signal:r}),"issueDetails","query",e)},searchIssues(e,a,r){return o(n=>t.request({document:He,variables:e,requestHeaders:{...a,...n},signal:r}),"searchIssues","query",e)},issueByNumber(e,a,r){return o(n=>t.request({document:Qe,variables:e,requestHeaders:{...a,...n},signal:r}),"issueByNumber","query",e)},closeIssue(e,a,r){return o(n=>t.request({document:$e,variables:e,requestHeaders:{...a,...n},signal:r}),"closeIssue","mutation",e)},reopenIssue(e,a,r){return o(n=>t.request({document:We,variables:e,requestHeaders:{...a,...n},signal:r}),"reopenIssue","mutation",e)},changeIssueAssignees(e,a,r){return o(n=>t.request({document:Ke,variables:e,requestHeaders:{...a,...n},signal:r}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,a,r){return o(n=>t.request({document:Ye,variables:e,requestHeaders:{...a,...n},signal:r}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,a,r){return o(n=>t.request({document:Xe,variables:e,requestHeaders:{...a,...n},signal:r}),"addIssueToProject","mutation",e)},createIssue(e,a,r){return o(n=>t.request({document:Ze,variables:e,requestHeaders:{...a,...n},signal:r}),"createIssue","mutation",e)},searchIssueMentions(e,a,r){return o(n=>t.request({document:Je,variables:e,requestHeaders:{...a,...n},signal:r}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,a,r){return o(n=>t.request({document:et,variables:e,requestHeaders:{...a,...n},signal:r}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,a,r){return o(n=>t.request({document:tt,variables:e,requestHeaders:{...a,...n},signal:r}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,a,r){return o(n=>t.request({document:at,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,a,r){return o(n=>t.request({document:rt,variables:e,requestHeaders:{...a,...n},signal:r}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,a,r){return o(n=>t.request({document:nt,variables:e,requestHeaders:{...a,...n},signal:r}),"changeProjectStatus","mutation",e)},projectDetails(e,a,r){return o(n=>t.request({document:ot,variables:e,requestHeaders:{...a,...n},signal:r}),"projectDetails","query",e)},searchPullRequests(e,a,r){return o(n=>t.request({document:it,variables:e,requestHeaders:{...a,...n},signal:r}),"searchPullRequests","query",e)},pullRequestDetails(e,a,r){return o(n=>t.request({document:st,variables:e,requestHeaders:{...a,...n},signal:r}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,a,r){return o(n=>t.request({document:ut,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,a,r){return o(n=>t.request({document:pt,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,a,r){return o(n=>t.request({document:lt,variables:e,requestHeaders:{...a,...n},signal:r}),"pullRequestCommits","query",e)},closePullRequest(e,a,r){return o(n=>t.request({document:yt,variables:e,requestHeaders:{...a,...n},signal:r}),"closePullRequest","mutation",e)},reopenPullRequest(e,a,r){return o(n=>t.request({document:ct,variables:e,requestHeaders:{...a,...n},signal:r}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,a,r){return o(n=>t.request({document:St,variables:e,requestHeaders:{...a,...n},signal:r}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,a,r){return o(n=>t.request({document:dt,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,a,r){return o(n=>t.request({document:It,variables:e,requestHeaders:{...a,...n},signal:r}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,a,r){return o(n=>t.request({document:bt,variables:e,requestHeaders:{...a,...n},signal:r}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,a,r){return o(n=>t.request({document:gt,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestToProject","mutation",e)},requestReview(e,a,r){return o(n=>t.request({document:Mt,variables:e,requestHeaders:{...a,...n},signal:r}),"requestReview","mutation",e)},mergePullRequest(e,a,r){return o(n=>t.request({document:mt,variables:e,requestHeaders:{...a,...n},signal:r}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,a,r){return o(n=>t.request({document:Rt,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,a,r){return o(n=>t.request({document:At,variables:e,requestHeaders:{...a,...n},signal:r}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,a,r){return o(n=>t.request({document:Pt,variables:e,requestHeaders:{...a,...n},signal:r}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,a,r){return o(n=>t.request({document:Et,variables:e,requestHeaders:{...a,...n},signal:r}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,a,r){return o(n=>t.request({document:Ct,variables:e,requestHeaders:{...a,...n},signal:r}),"createPullRequest","mutation",e)},initPullRequest(e,a,r){return o(n=>t.request({document:_t,variables:e,requestHeaders:{...a,...n},signal:r}),"initPullRequest","mutation",e)},searchRepositories(e,a,r){return o(n=>t.request({document:Dt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositories","query",e)},myLatestRepositories(e,a,r){return o(n=>t.request({document:Ut,variables:e,requestHeaders:{...a,...n},signal:r}),"myLatestRepositories","query",e)},milestonesForRepository(e,a,r){return o(n=>t.request({document:ft,variables:e,requestHeaders:{...a,...n},signal:r}),"milestonesForRepository","query",e)},commentsForPullRequest(e,a,r){return o(n=>t.request({document:xt,variables:e,requestHeaders:{...a,...n},signal:r}),"commentsForPullRequest","query",e)},dataForRepository(e,a,r){return o(n=>t.request({document:vt,variables:e,requestHeaders:{...a,...n},signal:r}),"dataForRepository","query",e)},searchRepositoryBranches(e,a,r){return o(n=>t.request({document:Tt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositoryBranches","query",e)},repositoryIssues(e,a,r){return o(n=>t.request({document:ht,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryIssues","query",e)},repositoryReleases(e,a,r){return o(n=>t.request({document:wt,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryReleases","query",e)},addStar(e,a,r){return o(n=>t.request({document:Bt,variables:e,requestHeaders:{...a,...n},signal:r}),"addStar","mutation",e)},removeStar(e,a,r){return o(n=>t.request({document:Ot,variables:e,requestHeaders:{...a,...n},signal:r}),"removeStar","mutation",e)},myStarredRepositories(e,a,r){return o(n=>t.request({document:qt,variables:e,requestHeaders:{...a,...n},signal:r}),"myStarredRepositories","query",e)},getViewer(e,a,r){return o(n=>t.request({document:Vt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewer","query",e)},getViewerStats(e,a,r){return o(n=>t.request({document:Lt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewerStats","query",e)},getViewerStatsDetails(e,a,r){return o(n=>t.request({document:Nt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewerStatsDetails","query",e)},widgetItem(e,a,r){return o(n=>t.request({document:Ft,variables:e,requestHeaders:{...a,...n},signal:r}),"widgetItem","query",e)}}}var z=null,G=null,ie=null,kt=(0,re.getPreferenceValues)();function zt({token:t,type:o}){let e=o==="personal"?`token ${t}`:`bearer ${t}`;ie=t,z=te(new oe.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),G=new ae.Octokit({auth:t})}var se=ne.OAuthService.github({personalAccessToken:kt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:zt});function q(){if(!z||!G)throw new Error("GitHub clients not initialized");return{github:z,octokit:G,token:ie}}var M=require("@raycast/api"),P=["container","npm","maven","docker","nuget","rubygems"],x=100,ue=5,Gt={container:"Container",npm:"npm",maven:"Maven",docker:"Docker",nuget:"NuGet",rubygems:"RubyGems"},Ht={container:M.Color.Blue,npm:M.Color.Red,maven:M.Color.Orange,docker:M.Color.SecondaryText,nuget:M.Color.Purple,rubygems:M.Color.Magenta};function R(t){return Gt[t]??t}function E(t){return{source:M.Icon.Box,tintColor:Ht[t]??M.Color.PrimaryText}}function pe(t){return t.visibility==="private"}function le(t){return typeof t.version_count=="number"?t.version_count:void 0}function ye(t){return[...t].sort((o,e)=>new Date(e.updated_at).getTime()-new Date(o.updated_at).getTime())}function ce(t){return P.flatMap(o=>{let e=t.filter(a=>a.package_type===o);return e.length===0?[]:[{packageType:o,title:R(o),packages:e}]})}function Se(t){return t.metadata?.container?.tags??t.metadata?.docker?.tag??[]}var T="read:packages",v=class extends Error{constructor(){super(`Your GitHub token is missing the "${T}" scope.`),this.name="MissingPackagesScopeError"}};function Qt(t){let o=t;return o?.response?.data?.message??o?.message??""}function $t(t){return t?.status!==403?!1:Qt(t).toLowerCase().includes(T)}async function Wt(t,o){let e=[];for(let a=1;a<=ue;a++){let{data:r}=await t.request("GET /user/packages",{package_type:o,per_page:x,page:a});if(e.push(...r),r.length<x)break}return e}function Ie(){let{octokit:t}=q();return(0,de.useCachedPromise)(async()=>{let o=await Promise.allSettled(P.map(r=>Wt(t,r)));if(o.every(r=>r.status==="rejected")){let r=o;throw r.some(n=>$t(n.reason))?new v:r[0].reason}let e=o.flatMap(r=>r.status==="fulfilled"?r.value:[]),a=P.filter((r,n)=>o[n].status==="rejected");return{packages:ye(e),failedTypes:a}},[],{keepPreviousData:!0})}var c=require("react/jsx-runtime");function H({isLoading:t,error:o}){return o instanceof v?(0,c.jsx)(u.List.EmptyView,{icon:u.Icon.Lock,title:"Missing Packages Scope",description:`Listing packages requires the "${T}" scope. Sign out and sign back in, or use a personal access token that has it.`,actions:(0,c.jsxs)(u.ActionPanel,{children:[(0,c.jsx)(u.Action,{title:"Open Extension Preferences",icon:u.Icon.Gear,onAction:u.openExtensionPreferences}),(0,c.jsx)(u.Action.OpenInBrowser,{title:"Create a Personal Access Token",url:`https://github.com/settings/tokens/new?description=Raycast&scopes=repo,read:org,read:user,project,notifications,${T}`})]})}):o?(0,c.jsx)(u.List.EmptyView,{icon:u.Icon.Warning,title:"Failed to Load Packages",description:O(o)}):t?(0,c.jsx)(u.List.EmptyView,{title:"Loading packages..."}):(0,c.jsx)(u.List.EmptyView,{icon:u.Icon.Box,title:"No Packages",description:"You haven't published any package to GitHub Packages yet.",actions:(0,c.jsx)(u.ActionPanel,{children:(0,c.jsx)(u.Action.OpenInBrowser,{title:"Learn About GitHub Packages",url:"https://docs.github.com/en/packages/learn-github-packages/introduction-to-github-packages"})})})}var s=require("@raycast/api"),L=require("date-fns");var ge=require("@raycast/api");var be=require("@raycast/api");function Me(t,o,{suffix:e="s",withNumber:a=!1}={}){let r=`${o}${t!==1?e:""}`;return a?`${t} ${r}`:r}var p=require("@raycast/api"),V=require("date-fns");var me=require("@raycast/utils");function Re(t){let{octokit:o}=q();return(0,me.useCachedPromise)((e,a)=>async({page:r})=>{let{data:n,headers:m}=await o.request("GET /user/packages/{package_type}/{package_name}/versions",{package_type:e,package_name:a,per_page:x,page:r+1});return{data:n,hasMore:m.link?.includes('rel="next"')??!1}},[t.package_type,t.name])}var S=require("react/jsx-runtime");function Q({pkg:t}){let{data:o,isLoading:e,error:a,pagination:r}=Re(t),n=o??[],m=n.length>0?`${n.length}${r?.hasMore?"+":""}`:void 0;return(0,S.jsxs)(p.List,{isLoading:e,navigationTitle:t.name,searchBarPlaceholder:"Filter versions",pagination:r,children:[(0,S.jsx)(p.List.Section,{title:"Versions",subtitle:m,children:n.map(b=>{let _=Se(b),A=new Date(b.created_at),y=b.html_url??t.html_url;return(0,S.jsx)(p.List.Item,{icon:E(t.package_type),title:b.name,subtitle:_.length>0?_.join(", "):void 0,accessories:[{date:A,tooltip:`Published ${(0,V.format)(A,"dd MMM yyyy 'at' HH:mm")} (${(0,V.formatDistanceToNow)(A,{addSuffix:!0})})`}],actions:(0,S.jsxs)(p.ActionPanel,{title:`Version: ${b.name}`,children:[(0,S.jsx)(p.Action.OpenInBrowser,{title:"Open in GitHub",icon:p.Icon.Globe,url:y}),(0,S.jsx)(p.Action.CopyToClipboard,{title:"Copy Version Name",content:b.name,shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,S.jsx)(p.Action.CopyToClipboard,{title:"Copy Version URL",content:y,shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}})]})},b.id)})}),a?(0,S.jsx)(p.List.EmptyView,{icon:p.Icon.Warning,title:"Failed to Load Versions",description:O(a)}):(0,S.jsx)(p.List.EmptyView,{icon:{source:p.Icon.Box,tintColor:p.Color.SecondaryText},title:"No Versions",description:"This package doesn't have any published version."})]})}var d=require("react/jsx-runtime");function $({pkg:t}){let o=new Date(t.updated_at),e=le(t),a=[];return pe(t)&&a.push({icon:{source:s.Icon.Lock,tintColor:s.Color.Orange},tooltip:"This package is private"}),e!==void 0&&a.push({text:`${e}`,icon:{source:s.Icon.Tag,tintColor:s.Color.SecondaryText},tooltip:Me(e,"version",{withNumber:!0})}),a.push({date:o,tooltip:`Updated ${(0,L.format)(o,"dd MMM yyyy 'at' HH:mm")} (${(0,L.formatDistanceToNow)(o,{addSuffix:!0})})`}),(0,d.jsx)(s.List.Item,{icon:E(t.package_type),title:t.name,subtitle:t.repository?.full_name??R(t.package_type),keywords:[t.package_type,R(t.package_type)],accessories:a,actions:(0,d.jsxs)(s.ActionPanel,{title:`Package: ${t.name}`,children:[(0,d.jsx)(s.Action.OpenInBrowser,{title:"Open in GitHub",icon:s.Icon.Globe,url:t.html_url}),(0,d.jsx)(s.Action.Push,{title:"Show Versions",icon:s.Icon.Tag,shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}},target:(0,d.jsx)(Q,{pkg:t})}),t.repository?(0,d.jsx)(s.Action.OpenInBrowser,{title:"Open Repository",icon:s.Icon.Folder,url:t.repository.html_url,shortcut:{macOS:{modifiers:["cmd"],key:"r"},Windows:{modifiers:["ctrl"],key:"r"}}}):null,(0,d.jsxs)(s.ActionPanel.Section,{children:[(0,d.jsx)(s.Action.CopyToClipboard,{title:"Copy Package Name",content:t.name,shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,d.jsx)(s.Action.CopyToClipboard,{title:"Copy Package URL",content:t.html_url,shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}})]})]})})}var N=require("@raycast/api");var h=require("react/jsx-runtime"),F="all";function W({packageTypes:t,setPackageType:o}){let e=P.filter(a=>t.includes(a));return(0,h.jsxs)(N.List.Dropdown,{tooltip:"Filter by Package Type",storeValue:!0,onChange:o,children:[(0,h.jsx)(N.List.Dropdown.Item,{title:"All Types",value:F}),e.map(a=>(0,h.jsx)(N.List.Dropdown.Item,{title:R(a),value:a,icon:E(a)},a))]})}var Ae=require("@raycast/utils");var Pe=(0,Ae.withAccessToken)(se);var I=require("react/jsx-runtime");function Kt(){let{data:t,isLoading:o,error:e,revalidate:a}=Ie(),[r,n]=(0,C.useState)(F),m=(0,C.useMemo)(()=>t?.packages??[],[t]),b=t?.failedTypes??[],_=(0,C.useMemo)(()=>[...new Set(m.map(y=>y.package_type))],[m]),A=(0,C.useMemo)(()=>{let y=r===F?m:m.filter(w=>w.package_type===r);return ce(y)},[m,r]);return(0,I.jsxs)(l.List,{isLoading:o,searchBarPlaceholder:"Filter packages by name",searchBarAccessory:_.length>1?(0,I.jsx)(W,{packageTypes:_,setPackageType:n}):void 0,children:[b.length>0?(0,I.jsx)(l.List.Section,{title:"Incomplete",children:(0,I.jsx)(l.List.Item,{icon:{source:l.Icon.Warning,tintColor:l.Color.Orange},title:`Couldn't load ${b.map(R).join(", ")}`,subtitle:"Some packages may be missing from this list",actions:(0,I.jsx)(l.ActionPanel,{children:(0,I.jsx)(l.Action,{title:"Reload",icon:l.Icon.ArrowClockwise,onAction:a})})})}):null,A.length>0?A.map(y=>(0,I.jsx)(l.List.Section,{title:y.title,subtitle:`${y.packages.length}`,children:y.packages.map(w=>(0,I.jsx)($,{pkg:w},w.id))},y.packageType)):(0,I.jsx)(H,{isLoading:o,error:e})]})}var Yt=Pe(Kt);
