"use strict";var fe=Object.create;var h=Object.defineProperty;var Ue=Object.getOwnPropertyDescriptor;var xe=Object.getOwnPropertyNames;var ve=Object.getPrototypeOf,Te=Object.prototype.hasOwnProperty;var he=(t,o)=>{for(var e in o)h(t,e,{get:o[e],enumerable:!0})},Y=(t,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let r of xe(o))!Te.call(t,r)&&r!==e&&h(t,r,{get:()=>o[r],enumerable:!(a=Ue(o,r))||a.enumerable});return t};var we=(t,o,e)=>(e=t!=null?fe(ve(t)):{},Y(o||!t||!t.__esModule?h(e,"default",{value:t,enumerable:!0}):e,t)),Oe=t=>Y(h({},"__esModule",{value:!0}),t);var oa={};he(oa,{default:()=>na});module.exports=Oe(oa);var R=require("@raycast/api"),_e=require("@raycast/utils"),De=require("lodash"),q=require("react");var re=require("@octokit/rest"),ne=require("@raycast/api"),oe=require("@raycast/utils"),ie=require("graphql-request");var i=we(require("graphql-tag")),_=i.default`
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
`,Be=i.default`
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
  ${_}
`,S=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,D=i.default`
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
  ${D}
  ${_}
  ${S}
`,qe=i.default`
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
  ${D}
  ${_}
  ${S}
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
`,Z=i.default`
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
`,J=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Ve=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,ee=i.default`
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
  ${D}
  ${Ve}
`,N=i.default`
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
  ${_}
  ${D}
  ${S}
`,Le=i.default`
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
  ${_}
  ${D}
  ${S}
`,Ne=i.default`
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
`,te=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,F=i.default`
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
`,Fe=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,je=i.default`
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
`,ke=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,ze=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ge=i.default`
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
  ${Be}
`,He=i.default`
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
`,Qe=i.default`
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
`,$e=i.default`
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
`,We=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${qe}
`,Ke=i.default`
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
`,Ye=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${f}
`,Xe=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Ze=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Je=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,et=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,tt=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,at=i.default`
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
`,rt=i.default`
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
`,nt=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Z}
`,ot=i.default`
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
  ${Z}
`,it=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${J}
`,st=i.default`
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
  ${J}
`,ut=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,pt=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${ee}
`,lt=i.default`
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
  ${N}
`,yt=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Le}
`,ct=i.default`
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
`,dt=i.default`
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
`,St=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Ne}
`,bt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,It=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,gt=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Mt=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,mt=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Rt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,At=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Pt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Et=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Ct=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,_t=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Dt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,ft=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ut=i.default`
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
`,xt=i.default`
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
  ${N}
`,vt=i.default`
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
  ${F}
`,Tt=i.default`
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
  ${F}
`,ht=i.default`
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
`,wt=i.default`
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
`,Ot=i.default`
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
  ${te}
  ${S}
`,Bt=i.default`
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
  ${te}
`,qt=i.default`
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
`,Vt=i.default`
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
  ${Fe}
`,Lt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Nt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ft=i.default`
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
  ${F}
`,jt=i.default`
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
  ${ee}
`,kt=i.default`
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
`,zt=i.default`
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
`,Gt=i.default`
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
  ${N}
  ${f}
`,Ht=(t,o,e,a)=>t();function ae(t,o=Ht){return{createLinkedBranch(e,a,r){return o(n=>t.request({document:je,variables:e,requestHeaders:{...a,...n},signal:r}),"createLinkedBranch","mutation",e)},createRef(e,a,r){return o(n=>t.request({document:ke,variables:e,requestHeaders:{...a,...n},signal:r}),"createRef","mutation",e)},deleteLinkedBranch(e,a,r){return o(n=>t.request({document:ze,variables:e,requestHeaders:{...a,...n},signal:r}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,a,r){return o(n=>t.request({document:Ge,variables:e,requestHeaders:{...a,...n},signal:r}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,a,r){return o(n=>t.request({document:He,variables:e,requestHeaders:{...a,...n},signal:r}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,a,r){return o(n=>t.request({document:Qe,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,a,r){return o(n=>t.request({document:$e,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryProjectsForIssues","query",e)},issueDetails(e,a,r){return o(n=>t.request({document:We,variables:e,requestHeaders:{...a,...n},signal:r}),"issueDetails","query",e)},searchIssues(e,a,r){return o(n=>t.request({document:Ke,variables:e,requestHeaders:{...a,...n},signal:r}),"searchIssues","query",e)},issueByNumber(e,a,r){return o(n=>t.request({document:Ye,variables:e,requestHeaders:{...a,...n},signal:r}),"issueByNumber","query",e)},closeIssue(e,a,r){return o(n=>t.request({document:Xe,variables:e,requestHeaders:{...a,...n},signal:r}),"closeIssue","mutation",e)},reopenIssue(e,a,r){return o(n=>t.request({document:Ze,variables:e,requestHeaders:{...a,...n},signal:r}),"reopenIssue","mutation",e)},changeIssueAssignees(e,a,r){return o(n=>t.request({document:Je,variables:e,requestHeaders:{...a,...n},signal:r}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,a,r){return o(n=>t.request({document:et,variables:e,requestHeaders:{...a,...n},signal:r}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,a,r){return o(n=>t.request({document:tt,variables:e,requestHeaders:{...a,...n},signal:r}),"addIssueToProject","mutation",e)},createIssue(e,a,r){return o(n=>t.request({document:at,variables:e,requestHeaders:{...a,...n},signal:r}),"createIssue","mutation",e)},searchIssueMentions(e,a,r){return o(n=>t.request({document:rt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,a,r){return o(n=>t.request({document:nt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,a,r){return o(n=>t.request({document:ot,variables:e,requestHeaders:{...a,...n},signal:r}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,a,r){return o(n=>t.request({document:it,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,a,r){return o(n=>t.request({document:st,variables:e,requestHeaders:{...a,...n},signal:r}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,a,r){return o(n=>t.request({document:ut,variables:e,requestHeaders:{...a,...n},signal:r}),"changeProjectStatus","mutation",e)},projectDetails(e,a,r){return o(n=>t.request({document:pt,variables:e,requestHeaders:{...a,...n},signal:r}),"projectDetails","query",e)},searchPullRequests(e,a,r){return o(n=>t.request({document:lt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchPullRequests","query",e)},pullRequestDetails(e,a,r){return o(n=>t.request({document:yt,variables:e,requestHeaders:{...a,...n},signal:r}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,a,r){return o(n=>t.request({document:ct,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,a,r){return o(n=>t.request({document:dt,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,a,r){return o(n=>t.request({document:St,variables:e,requestHeaders:{...a,...n},signal:r}),"pullRequestCommits","query",e)},closePullRequest(e,a,r){return o(n=>t.request({document:bt,variables:e,requestHeaders:{...a,...n},signal:r}),"closePullRequest","mutation",e)},reopenPullRequest(e,a,r){return o(n=>t.request({document:It,variables:e,requestHeaders:{...a,...n},signal:r}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,a,r){return o(n=>t.request({document:gt,variables:e,requestHeaders:{...a,...n},signal:r}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,a,r){return o(n=>t.request({document:Mt,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,a,r){return o(n=>t.request({document:mt,variables:e,requestHeaders:{...a,...n},signal:r}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,a,r){return o(n=>t.request({document:Rt,variables:e,requestHeaders:{...a,...n},signal:r}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,a,r){return o(n=>t.request({document:At,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestToProject","mutation",e)},requestReview(e,a,r){return o(n=>t.request({document:Pt,variables:e,requestHeaders:{...a,...n},signal:r}),"requestReview","mutation",e)},mergePullRequest(e,a,r){return o(n=>t.request({document:Et,variables:e,requestHeaders:{...a,...n},signal:r}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,a,r){return o(n=>t.request({document:Ct,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,a,r){return o(n=>t.request({document:_t,variables:e,requestHeaders:{...a,...n},signal:r}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,a,r){return o(n=>t.request({document:Dt,variables:e,requestHeaders:{...a,...n},signal:r}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,a,r){return o(n=>t.request({document:ft,variables:e,requestHeaders:{...a,...n},signal:r}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,a,r){return o(n=>t.request({document:Ut,variables:e,requestHeaders:{...a,...n},signal:r}),"createPullRequest","mutation",e)},initPullRequest(e,a,r){return o(n=>t.request({document:xt,variables:e,requestHeaders:{...a,...n},signal:r}),"initPullRequest","mutation",e)},searchRepositories(e,a,r){return o(n=>t.request({document:vt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositories","query",e)},myLatestRepositories(e,a,r){return o(n=>t.request({document:Tt,variables:e,requestHeaders:{...a,...n},signal:r}),"myLatestRepositories","query",e)},milestonesForRepository(e,a,r){return o(n=>t.request({document:ht,variables:e,requestHeaders:{...a,...n},signal:r}),"milestonesForRepository","query",e)},commentsForPullRequest(e,a,r){return o(n=>t.request({document:wt,variables:e,requestHeaders:{...a,...n},signal:r}),"commentsForPullRequest","query",e)},dataForRepository(e,a,r){return o(n=>t.request({document:Ot,variables:e,requestHeaders:{...a,...n},signal:r}),"dataForRepository","query",e)},searchRepositoryBranches(e,a,r){return o(n=>t.request({document:Bt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositoryBranches","query",e)},repositoryIssues(e,a,r){return o(n=>t.request({document:qt,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryIssues","query",e)},repositoryReleases(e,a,r){return o(n=>t.request({document:Vt,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryReleases","query",e)},addStar(e,a,r){return o(n=>t.request({document:Lt,variables:e,requestHeaders:{...a,...n},signal:r}),"addStar","mutation",e)},removeStar(e,a,r){return o(n=>t.request({document:Nt,variables:e,requestHeaders:{...a,...n},signal:r}),"removeStar","mutation",e)},myStarredRepositories(e,a,r){return o(n=>t.request({document:Ft,variables:e,requestHeaders:{...a,...n},signal:r}),"myStarredRepositories","query",e)},getViewer(e,a,r){return o(n=>t.request({document:jt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewer","query",e)},getViewerStats(e,a,r){return o(n=>t.request({document:kt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewerStats","query",e)},getViewerStatsDetails(e,a,r){return o(n=>t.request({document:zt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewerStatsDetails","query",e)},widgetItem(e,a,r){return o(n=>t.request({document:Gt,variables:e,requestHeaders:{...a,...n},signal:r}),"widgetItem","query",e)}}}var j=null,k=null,se=null,Qt=(0,ne.getPreferenceValues)();function $t({token:t,type:o}){let e=o==="personal"?`token ${t}`:`bearer ${t}`;se=t,j=ae(new ie.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),k=new re.Octokit({auth:t})}var ue=oe.OAuthService.github({personalAccessToken:Qt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:$t});function d(){if(!j||!k)throw new Error("GitHub clients not initialized");return{github:j,octokit:k,token:se}}var Se=require("@raycast/api");var p=require("@raycast/api"),pe=require("date-fns");function Wt(t,o){return`notification_referrer_id=${Buffer.from(`018:NotificationThread${t}:${o}`).toString("base64")}`}function U(t,o,e,a=""){let r=t.replace("api.github.com/repos","github.com");if(r.indexOf("/pulls/")!==-1&&(r=r.replace("/pulls/","/pull/")),r.indexOf("/releases/")!==-1&&(r=r.replace("/repos",""),r=r.substring(0,r.lastIndexOf("/"))),e){let n=Wt(o,e);return`${r}?${n}${a}`}return r}var Kt=t=>t?/comments\/(?<id>\d+)/g.exec(t)?.groups?.id:void 0;async function le(t,o){if(t.subject.url){let e=Kt(t.subject.latest_comment_url);return U(t.subject.url,t.id,o,e?"#issuecomment-"+e:void 0)}else{if(t.subject.type==="CheckSuite")return U(`${t.repository.html_url}/actions`,t.id,o);if(t.subject.type==="Discussion"){let e=null;try{e=await Zt(t)}catch(a){console.error("Failed to get discussion number",a)}return U(`${t.repository.html_url}/discussions/${e??""}`,t.id,o)}else{if(t.subject.type==="RepositoryInvitation")return`${t.repository.html_url}/invitations`;if(t.subject.type==="RepositoryVulnerabilityAlert")return U(`${t.repository.html_url}/security/dependabot`,t.id,o)}}return U(t.repository.html_url,t.id,o)}async function ye(t){try{if(t.subject.type==="PullRequest"){let{octokit:e}=d(),a=await e.pulls.get({owner:t.repository.owner.login,repo:t.repository.name,pull_number:parseInt(t.subject.url.split("/").at(-1))});return a.data.merged?{value:{source:"pull-request-merged.svg",tintColor:p.Color.Purple},tooltip:"Merged"}:a.data.state==="closed"?{value:{source:"pull-request-closed.svg",tintColor:p.Color.Red},tooltip:"Closed"}:a.data.draft?{value:{source:"pull-request-draft.svg",tintColor:p.Color.SecondaryText},tooltip:"Draft"}:{value:{source:"pull-request-open.svg",tintColor:p.Color.Green},tooltip:"Open"}}if(t.subject.type==="Issue"){let{octokit:e}=d(),a=await e.rest.issues.get({owner:t.repository.owner.login,repo:t.repository.name,issue_number:parseInt(t.subject.url.split("/").at(-1))});return a.data.state==="closed"?a.data.state_reason==="completed"?{value:{source:"issue-closed.svg",tintColor:p.Color.Purple},tooltip:"Closed as completed"}:a.data.state_reason==="not_planned"?{value:{source:"skip.svg",tintColor:p.Color.SecondaryText},tooltip:"Closed as not planned"}:{value:{source:"issue-closed.svg",tintColor:p.Color.Purple},tooltip:"Closed"}:{value:{source:"issue-open.svg",tintColor:p.Color.Green},tooltip:"Open"}}let o;switch(t.subject.type){case"Commit":o={value:{source:"commit.svg"},tooltip:"Commit"};break;case"Release":o={value:{source:"tag.svg",tintColor:p.Color.Blue},tooltip:"Release"};break;case"CheckSuite":o={value:t.subject.title.match(/(succeeded)/i)?{source:p.Icon.CheckCircle,tintColor:p.Color.Green}:t.subject.title.match(/(failed)/i)?{source:p.Icon.XMarkCircle,tintColor:p.Color.Red}:t.subject.title.match(/(skipped|cancelled)/i)?{source:"skip.svg",tintColor:p.Color.SecondaryText}:{source:p.Icon.QuestionMarkCircle,tintColor:p.Color.SecondaryText},tooltip:"Workflow Run"};break;case"Discussion":o={value:{source:"comment-discussion.svg"},tooltip:"Comment"};break;case"RepositoryInvitation":o={value:{source:"mail.svg"},tooltip:"Repository Invitation"};break;case"RepositoryVulnerabilityAlert":o={value:{source:"alert.svg"},tooltip:"Repository} Vulnerability Alert"};break;default:o={value:{source:p.Icon.Circle},tooltip:"Unknown"};break}return o.tooltip=`Subject type: ${o.tooltip}`,o}catch{return{value:{source:p.Icon.Warning,tintColor:p.Color.Red},tooltip:"Could not load icon"}}}function x(t){switch(t.subject.type){case"PullRequest":return"Pull Request";case"CheckSuite":return"Check Suite";case"RepositoryInvitation":return"Repository Invitation";case"RepositoryVulnerabilityAlert":return"Repository Vulnerability Alert";default:return t.subject.type}}function w(t){let o=Yt(t),e=Xt(t);return e?`${e} \uFF65 ${t.repository.full_name} \uFF65 ${o}`:`${t.repository.full_name} \uFF65 ${o}`}function Yt(t){switch(t.reason){case"assign":return"Assigned";case"author":return"Author";case"comment":return"Commented";case"ci_activity":return"CI Activity";case"invitation":return"Invited";case"manual":return"Subscribed";case"mention":return"Mentioned";case"review_requested":return"Review Requested";case"security_alert":return"Security Alert";case"state_change":return"Changed";case"subscribed":return"Watching";case"team_mention":return"Team Mentioned";default:return""}}function Xt(t){if(t.subject.type!=="Issue"&&t.subject.type!=="PullRequest")return;let o=t.subject.url?.split("/").at(-1);return o?`#${o}`:void 0}function ce(t){return`Updated: ${(0,pe.format)(t,"EEEE d MMMM yyyy 'at' HH:mm")}`}async function Zt(t){let{github:o}=d(),e=t.repository.full_name,a=t.updated_at.split("T")[0],r=t.subject.title;return(await o.getGitHubDiscussionNumber({filter:`repo:${e} updated:>=${a} in:title ${r}`}))?.search?.nodes?.[0]?.number??null}var s=require("@raycast/api"),de=require("@raycast/utils");function b(t){return t?.response?.errors?t.response.errors[0].message:t instanceof Error?t.message:String(t)}var l=require("react/jsx-runtime");function z({notification:t,userId:o,mutateList:e}){let{octokit:a}=d(),{data:r}=(0,de.usePromise)((u,m)=>le(u,m),[t,o]);async function n(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Marking notification as read"});try{await a.activity.markThreadAsRead({thread_id:parseInt(t.id)}),await e(),await(0,s.launchCommand)({name:"unread-notifications",type:s.LaunchType.UserInitiated}),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Marked notification as read"})}catch(u){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed marking notification as read",message:b(u)})}}async function I(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Marking notification as done"});try{await a.activity.markThreadAsDone({thread_id:parseInt(t.id)}),await e(),await(0,s.launchCommand)({name:"unread-notifications",type:s.LaunchType.UserInitiated}),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Marked notification as done"})}catch(u){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed marking notification as done",message:b(u)})}}async function y(u){try{r&&await(0,s.open)(r),u&&(await a.activity.markThreadAsRead({thread_id:parseInt(t.id)}),await e())}catch(m){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed opening notification",message:b(m)})}}async function P(){try{let m=(await a.repos.listInvitationsForAuthenticatedUser()).data.find(C=>C.repository.url===t.repository.url);await a.repos.acceptInvitationForAuthenticatedUser({invitation_id:m?.id||0}),(0,s.open)(t.repository.html_url),await e()}catch(u){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed opening notification",message:b(u)})}}async function V(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Marking all notifications as read"});try{await a.activity.markNotificationsAsRead(),await e(),await(0,s.launchCommand)({name:"unread-notifications",type:s.LaunchType.UserInitiated}),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Marked all notifications as read"})}catch(u){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed marking all notification as read",message:b(u)})}}async function T(){await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Unsubscribing"});try{await a.activity.deleteThreadSubscription({thread_id:parseInt(t.id)}),await e(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Unsubscribed"})}catch(u){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed unsubscribing",message:b(u)})}}let E=t.subject.type==="RepositoryInvitation";return(0,l.jsxs)(s.ActionPanel,{title:w(t),children:[(0,l.jsx)(s.Action,{title:E?"Accept Invitation":"Open in Browser",icon:s.Icon.Globe,onAction:()=>E?P():y(t.unread)}),t.unread?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(s.Action,{title:"Mark as Read",icon:s.Icon.Circle,onAction:n}),(0,l.jsx)(s.Action,{title:"Mark All as Read",icon:s.Icon.Circle,shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:V})]}):null,(0,l.jsx)(s.Action,{title:"Mark as Done",icon:s.Icon.Circle,onAction:I,shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}}}),(0,l.jsx)(s.Action,{title:"Unsubscribe",icon:s.Icon.BellDisabled,shortcut:s.Keyboard.Shortcut.Common.Pin,onAction:T}),(0,l.jsxs)(s.ActionPanel.Section,{children:[r?(0,l.jsx)(s.Action.CopyToClipboard,{content:r,title:`Copy ${x(t)} URL`,shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null,(0,l.jsx)(s.Action.CopyToClipboard,{content:t.subject.title,title:`Copy ${x(t)} Title`,shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}})]}),(0,l.jsx)(s.ActionPanel.Section,{children:(0,l.jsx)(s.Action,{icon:s.Icon.ArrowClockwise,title:"Refresh",onAction:e,shortcut:s.Keyboard.Shortcut.Common.Refresh})})]})}var G=require("react/jsx-runtime");function O({notification:t,userId:o,mutateList:e}){let a=new Date(t.updated_at);return(0,G.jsx)(Se.List.Item,{icon:{value:t.icon.value,tooltip:x(t)},title:t.subject.title,subtitle:w(t),accessories:[{date:a,tooltip:ce(a)}],actions:(0,G.jsx)(z,{notification:t,userId:o,mutateList:e})})}var g=require("@raycast/api");var Me=require("@raycast/utils");var H=require("node:child_process");var Ie=require("node:util"),c=require("@raycast/api"),Jt=require("@raycast/utils");var xa=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:c.Color.PrimaryText},shortcut:c.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:c.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:c.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:c.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:c.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:c.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:c.Color.PrimaryText}}];var ea=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],ta=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],aa=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],va=ea[0].value,Ta=ta[0].value,ha=aa[0].value;var wa=(0,Ie.promisify)(H.execFile);var v="\x1B",be="\x07",Oa=new RegExp(`${v}][^${be}${v}]*(?:${be}|${v}\\\\)`,"g"),Ba=new RegExp(`${v}\\[[0-9;?]*[A-Za-z]`,"g"),qa=new RegExp(`${v}\\([0-9A-Za-z]`,"g");var ge=require("@raycast/utils");function B(){let{github:t}=d(),{data:o}=(0,ge.useCachedPromise)(async()=>(await t.getViewer()).viewer);return o}function me(){let{github:t}=d(),a=["user:@me",...B()?.organizations?.nodes?.flatMap(r=>r?.login?[`org:${r.login}`]:[])??[]].join(" ");return(0,Me.useCachedPromise)(async r=>{let I=(await Promise.allSettled(r.split(" ").map(y=>t.searchRepositories({query:`${y} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(y=>y.status==="fulfilled"?y.value.search.nodes:[]);return[...new Map(I.map(y=>[y.id,y])).values()].sort((y,P)=>new Date(P.updatedAt).getTime()-new Date(y.updatedAt).getTime())},[a])}var A=require("react/jsx-runtime");function Q({setSelectedRepository:t,withAllRepositories:o=!0}){let{data:e}=me();return(0,A.jsxs)(g.List.Dropdown,{tooltip:"Select Repository",storeValue:!0,onChange:t,children:[o?(0,A.jsx)(g.List.Dropdown.Item,{value:"",title:"All Repositories",icon:g.Icon.List}):null,e&&e.length>0?(0,A.jsx)(g.List.Dropdown.Section,{children:e.map(a=>(0,A.jsx)(g.List.Dropdown.Item,{title:a.nameWithOwner,value:a.nameWithOwner,icon:{source:a.owner.avatarUrl,mask:g.Image.Mask.Circle}},a.id))}):null]})}var Ae=require("@raycast/api");var Re=require("@raycast/api");function Pe(t){return[...new Map(t.map(o=>[o.id,o])).values()]}var Ee=require("@raycast/utils");var Ce=(0,Ee.withAccessToken)(ue);var M=require("react/jsx-runtime"),$=25;function ra(){let{octokit:t}=d(),o=B(),[e,a]=(0,q.useState)(null),{data:r,isLoading:n,error:I,mutate:y,pagination:P}=(0,_e.useCachedPromise)(u=>async({cursor:m})=>{let C=m?Number(m):1,L=u?await t.activity.listRepoNotificationsForAuthenticatedUser({owner:u.split("/")[0],repo:u.split("/")[1],all:!0,per_page:$,page:C}):await t.activity.listNotificationsForAuthenticatedUser({all:!0,per_page:$,page:C}),W=L.headers.link?.includes('rel="next"')??L.data.length===$;return{data:await Promise.all(L.data.map(async K=>({...K,icon:await ye(K)}))),hasMore:W,cursor:W?String(C+1):void 0}},[e]),V=(0,q.useMemo)(()=>Pe(r??[]),[r]),[T,E]=(0,De.partition)(V,u=>u.unread);return(0,M.jsxs)(R.List,{isLoading:n,searchBarPlaceholder:"Filter by title",searchBarAccessory:(0,M.jsx)(Q,{setSelectedRepository:a}),pagination:P,children:[T.length>0?(0,M.jsx)(R.List.Section,{title:"Unread",children:T.map(u=>(0,M.jsx)(O,{notification:u,userId:o?.id,mutateList:y},u.id))}):null,E.length>0?(0,M.jsx)(R.List.Section,{title:"Read",children:E.map(u=>(0,M.jsx)(O,{notification:u,userId:o?.id,mutateList:y},u.id))}):null,(0,M.jsx)(R.List.EmptyView,{icon:I?R.Icon.Warning:void 0,title:I?"Failed to Load Notifications":"No recent notifications found",description:I?b(I):void 0})]})}var na=Ce(ra);
