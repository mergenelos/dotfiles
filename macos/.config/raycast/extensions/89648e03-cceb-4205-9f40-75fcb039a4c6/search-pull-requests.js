"use strict";var Sa=Object.create;var Ue=Object.defineProperty;var ba=Object.getOwnPropertyDescriptor;var Ia=Object.getOwnPropertyNames;var ga=Object.getPrototypeOf,Ma=Object.prototype.hasOwnProperty;var ma=(e,o)=>{for(var t in o)Ue(e,t,{get:o[t],enumerable:!0})},It=(e,o,t,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of Ia(o))!Ma.call(e,n)&&n!==t&&Ue(e,n,{get:()=>o[n],enumerable:!(r=ba(o,n))||r.enumerable});return e};var We=(e,o,t)=>(t=e!=null?Sa(ga(e)):{},It(o||!e||!e.__esModule?Ue(t,"default",{value:e,enumerable:!0}):t,e)),Ra=e=>It(Ue({},"__esModule",{value:!0}),e);var rn={};ma(rn,{default:()=>an});module.exports=Ra(rn);var Ce=require("@raycast/api"),Fe=require("@raycast/utils"),ya=require("lodash"),bt=require("react");var Et=require("@octokit/rest"),Ct=require("@raycast/api"),ft=require("@raycast/utils"),Dt=require("graphql-request");var y=We(require("graphql-tag")),be=y.default`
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
`,Aa=y.default`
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
  ${be}
`,H=y.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Ie=y.default`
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
  ${H}
`,ge=y.default`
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
  ${Ie}
  ${be}
  ${H}
`,Pa=y.default`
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
  ${Ie}
  ${be}
  ${H}
`,gt=y.default`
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
`,Mt=y.default`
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
`,mt=y.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Ea=y.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Rt=y.default`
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
  ${Ie}
  ${Ea}
`,Ke=y.default`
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
  ${be}
  ${Ie}
  ${H}
`,Ca=y.default`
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
  ${be}
  ${Ie}
  ${H}
`,fa=y.default`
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
`,At=y.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Ye=y.default`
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
`,Da=y.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,_a=y.default`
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
`,xa=y.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ua=y.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,va=y.default`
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
  ${Aa}
`,ha=y.default`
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
`,Ta=y.default`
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
  ${H}
`,wa=y.default`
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
`,Oa=y.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Pa}
`,Ba=y.default`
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
  ${ge}
`,qa=y.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${ge}
`,La=y.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Va=y.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Na=y.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Fa=y.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ka=y.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ja=y.default`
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
  ${ge}
`,za=y.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${gt}
`,Ga=y.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Mt}
`,Ha=y.default`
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
  ${gt}
  ${Mt}
`,Qa=y.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${mt}
`,$a=y.default`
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
  ${mt}
`,Wa=y.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Ka=y.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Rt}
`,Ya=y.default`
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
  ${Ke}
`,Xa=y.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ca}
`,Ja=y.default`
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
  ${H}
`,Za=y.default`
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
`,er=y.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${fa}
`,tr=y.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ar=y.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,rr=y.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,nr=y.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,or=y.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,ir=y.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,sr=y.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,ur=y.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,pr=y.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,lr=y.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,cr=y.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,yr=y.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,dr=y.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Sr=y.default`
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
`,br=y.default`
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
  ${Ke}
`,Ir=y.default`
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
  ${Ye}
`,gr=y.default`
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
  ${Ye}
`,Mr=y.default`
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
`,mr=y.default`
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
`,Rr=y.default`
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
  ${At}
  ${H}
`,Ar=y.default`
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
  ${At}
`,Pr=y.default`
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
  ${ge}
`,Er=y.default`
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
  ${Da}
`,Cr=y.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,fr=y.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Dr=y.default`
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
  ${Ye}
`,_r=y.default`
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
  ${H}
  ${Rt}
`,xr=y.default`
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
  ${H}
`,Ur=y.default`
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
`,vr=y.default`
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
  ${Ke}
  ${ge}
`,hr=(e,o,t,r)=>e();function Pt(e,o=hr){return{createLinkedBranch(t,r,n){return o(a=>e.request({document:_a,variables:t,requestHeaders:{...r,...a},signal:n}),"createLinkedBranch","mutation",t)},createRef(t,r,n){return o(a=>e.request({document:xa,variables:t,requestHeaders:{...r,...a},signal:n}),"createRef","mutation",t)},deleteLinkedBranch(t,r,n){return o(a=>e.request({document:Ua,variables:t,requestHeaders:{...r,...a},signal:n}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,r,n){return o(a=>e.request({document:va,variables:t,requestHeaders:{...r,...a},signal:n}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,r,n){return o(a=>e.request({document:ha,variables:t,requestHeaders:{...r,...a},signal:n}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,r,n){return o(a=>e.request({document:Ta,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,r,n){return o(a=>e.request({document:wa,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForIssues","query",t)},issueDetails(t,r,n){return o(a=>e.request({document:Oa,variables:t,requestHeaders:{...r,...a},signal:n}),"issueDetails","query",t)},searchIssues(t,r,n){return o(a=>e.request({document:Ba,variables:t,requestHeaders:{...r,...a},signal:n}),"searchIssues","query",t)},issueByNumber(t,r,n){return o(a=>e.request({document:qa,variables:t,requestHeaders:{...r,...a},signal:n}),"issueByNumber","query",t)},closeIssue(t,r,n){return o(a=>e.request({document:La,variables:t,requestHeaders:{...r,...a},signal:n}),"closeIssue","mutation",t)},reopenIssue(t,r,n){return o(a=>e.request({document:Va,variables:t,requestHeaders:{...r,...a},signal:n}),"reopenIssue","mutation",t)},changeIssueAssignees(t,r,n){return o(a=>e.request({document:Na,variables:t,requestHeaders:{...r,...a},signal:n}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,r,n){return o(a=>e.request({document:Fa,variables:t,requestHeaders:{...r,...a},signal:n}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,r,n){return o(a=>e.request({document:ka,variables:t,requestHeaders:{...r,...a},signal:n}),"addIssueToProject","mutation",t)},createIssue(t,r,n){return o(a=>e.request({document:ja,variables:t,requestHeaders:{...r,...a},signal:n}),"createIssue","mutation",t)},searchIssueMentions(t,r,n){return o(a=>e.request({document:za,variables:t,requestHeaders:{...r,...a},signal:n}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,r,n){return o(a=>e.request({document:Ga,variables:t,requestHeaders:{...r,...a},signal:n}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,r,n){return o(a=>e.request({document:Ha,variables:t,requestHeaders:{...r,...a},signal:n}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,r,n){return o(a=>e.request({document:Qa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,r,n){return o(a=>e.request({document:$a,variables:t,requestHeaders:{...r,...a},signal:n}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,r,n){return o(a=>e.request({document:Wa,variables:t,requestHeaders:{...r,...a},signal:n}),"changeProjectStatus","mutation",t)},projectDetails(t,r,n){return o(a=>e.request({document:Ka,variables:t,requestHeaders:{...r,...a},signal:n}),"projectDetails","query",t)},searchPullRequests(t,r,n){return o(a=>e.request({document:Ya,variables:t,requestHeaders:{...r,...a},signal:n}),"searchPullRequests","query",t)},pullRequestDetails(t,r,n){return o(a=>e.request({document:Xa,variables:t,requestHeaders:{...r,...a},signal:n}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,r,n){return o(a=>e.request({document:Ja,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,r,n){return o(a=>e.request({document:Za,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,r,n){return o(a=>e.request({document:er,variables:t,requestHeaders:{...r,...a},signal:n}),"pullRequestCommits","query",t)},closePullRequest(t,r,n){return o(a=>e.request({document:tr,variables:t,requestHeaders:{...r,...a},signal:n}),"closePullRequest","mutation",t)},reopenPullRequest(t,r,n){return o(a=>e.request({document:ar,variables:t,requestHeaders:{...r,...a},signal:n}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,r,n){return o(a=>e.request({document:rr,variables:t,requestHeaders:{...r,...a},signal:n}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,r,n){return o(a=>e.request({document:nr,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,r,n){return o(a=>e.request({document:or,variables:t,requestHeaders:{...r,...a},signal:n}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,r,n){return o(a=>e.request({document:ir,variables:t,requestHeaders:{...r,...a},signal:n}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,r,n){return o(a=>e.request({document:sr,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestToProject","mutation",t)},requestReview(t,r,n){return o(a=>e.request({document:ur,variables:t,requestHeaders:{...r,...a},signal:n}),"requestReview","mutation",t)},mergePullRequest(t,r,n){return o(a=>e.request({document:pr,variables:t,requestHeaders:{...r,...a},signal:n}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,r,n){return o(a=>e.request({document:lr,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,r,n){return o(a=>e.request({document:cr,variables:t,requestHeaders:{...r,...a},signal:n}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,r,n){return o(a=>e.request({document:yr,variables:t,requestHeaders:{...r,...a},signal:n}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,r,n){return o(a=>e.request({document:dr,variables:t,requestHeaders:{...r,...a},signal:n}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,r,n){return o(a=>e.request({document:Sr,variables:t,requestHeaders:{...r,...a},signal:n}),"createPullRequest","mutation",t)},initPullRequest(t,r,n){return o(a=>e.request({document:br,variables:t,requestHeaders:{...r,...a},signal:n}),"initPullRequest","mutation",t)},searchRepositories(t,r,n){return o(a=>e.request({document:Ir,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositories","query",t)},myLatestRepositories(t,r,n){return o(a=>e.request({document:gr,variables:t,requestHeaders:{...r,...a},signal:n}),"myLatestRepositories","query",t)},milestonesForRepository(t,r,n){return o(a=>e.request({document:Mr,variables:t,requestHeaders:{...r,...a},signal:n}),"milestonesForRepository","query",t)},commentsForPullRequest(t,r,n){return o(a=>e.request({document:mr,variables:t,requestHeaders:{...r,...a},signal:n}),"commentsForPullRequest","query",t)},dataForRepository(t,r,n){return o(a=>e.request({document:Rr,variables:t,requestHeaders:{...r,...a},signal:n}),"dataForRepository","query",t)},searchRepositoryBranches(t,r,n){return o(a=>e.request({document:Ar,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositoryBranches","query",t)},repositoryIssues(t,r,n){return o(a=>e.request({document:Pr,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryIssues","query",t)},repositoryReleases(t,r,n){return o(a=>e.request({document:Er,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryReleases","query",t)},addStar(t,r,n){return o(a=>e.request({document:Cr,variables:t,requestHeaders:{...r,...a},signal:n}),"addStar","mutation",t)},removeStar(t,r,n){return o(a=>e.request({document:fr,variables:t,requestHeaders:{...r,...a},signal:n}),"removeStar","mutation",t)},myStarredRepositories(t,r,n){return o(a=>e.request({document:Dr,variables:t,requestHeaders:{...r,...a},signal:n}),"myStarredRepositories","query",t)},getViewer(t,r,n){return o(a=>e.request({document:_r,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewer","query",t)},getViewerStats(t,r,n){return o(a=>e.request({document:xr,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewerStats","query",t)},getViewerStatsDetails(t,r,n){return o(a=>e.request({document:Ur,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewerStatsDetails","query",t)},widgetItem(t,r,n){return o(a=>e.request({document:vr,variables:t,requestHeaders:{...r,...a},signal:n}),"widgetItem","query",t)}}}var Xe=null,Je=null,_t=null,Tr=(0,Ct.getPreferenceValues)();function wr({token:e,type:o}){let t=o==="personal"?`token ${e}`:`bearer ${e}`;_t=e,Xe=Pt(new Dt.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),Je=new Et.Octokit({auth:e})}var xt=ft.OAuthService.github({personalAccessToken:Tr.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:wr});function D(){if(!Xe||!Je)throw new Error("GitHub clients not initialized");return{github:Xe,octokit:Je,token:_t}}var Z=require("@raycast/api"),Or=We(require("react")),vt=require("react/jsx-runtime");function Br(e){let o=e.min||1,t=e.max||100,r=e.default||10,a=(0,Z.getPreferenceValues)()[e.name]||"",I=Number(a);return isNaN(I)||I<o||I>t?r:I}function Ut(){return Math.min(Br({name:"numberOfResults",default:50}),25)}var X=require("@raycast/api");var g=require("@raycast/api"),z=require("@raycast/utils"),ne=require("react");var M=require("@raycast/api"),oa=require("@raycast/utils"),ia=require("date-fns");var P=require("@raycast/api");function ve(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var pe={CHANGES_REQUESTED:{icon:"XMarkCircle",color:"Red",text:"Changes Requested",tooltip:"Changes requested"},APPROVED:{icon:"CheckCircle",color:"Green",text:"Approved",tooltip:"Approved"},COMMENTED:{icon:"Message",color:"Blue",text:"Commented",tooltip:"Reviewed (commented)"},REVIEW_REQUIRED:{icon:"Eye",color:"Yellow",text:"Review Required",tooltip:"Review required"}};function ht(e){return e?e.__typename==="Bot"||!!e.login?.toLowerCase().endsWith("[bot]"):!1}function le(e){return e?e.toLowerCase():null}function Tt(e,o){if(!e||!o)return!1;if(e.id&&o.id&&e.id===o.id)return!0;let t=le(e.login),r=le(o.login);return!!(t&&r&&t===r)}function he(e){if(e.reviewDecision==="CHANGES_REQUESTED")return pe.CHANGES_REQUESTED;if(e.reviewDecision==="APPROVED")return pe.APPROVED;let o=(e.latestOpinionatedReviews?.nodes??[]).filter(p=>p!=null),t=!1,r=!1,n=new Set,a=new Set;for(let p of o){if(p.state==="CHANGES_REQUESTED")t=!0;else if(p.state==="APPROVED")r=!0;else continue;p.author?.id&&n.add(p.author.id);let c=le(p.author?.login);c&&a.add(c)}return t?pe.CHANGES_REQUESTED:e.reviewDecision==null&&r?pe.APPROVED:(e.latestReviews?.nodes??[]).filter(p=>p!=null).some(p=>{if(p.state!=="COMMENTED"||!p.author||Tt(p.author,e.author)||ht(p.author)||p.author.id&&n.has(p.author.id))return!1;let c=le(p.author.login);return!(c&&a.has(c))})?pe.COMMENTED:e.reviewDecision==="REVIEW_REQUIRED"||(e.reviewRequests?.totalCount??0)>0?pe.REVIEW_REQUIRED:null}function wt(e){let o=[],t=[],r=[],n=[],a=new Set,I=new Set,u=s=>{if(!s)return!1;if(s.id&&a.has(s.id))return!0;let l=le(s.login);return!!(l&&I.has(l))},p=s=>{if(!s)return;s.id&&a.add(s.id);let l=le(s.login);l&&I.add(l)};for(let s of e.reviewRequests?.nodes??[]){let l=s?.requestedReviewer;if(!l||!("id"in l)||!l.id)continue;let x;"userName"in l&&(x=l.userName),"teamName"in l&&(x=l.teamName);let C;"githubUsername"in l&&(C=l.githubUsername);let b;"userAvatarURL"in l&&(b=l.userAvatarURL),"teamAvatarURL"in l&&(b=l.teamAvatarURL);let T={id:l.id,name:x,login:C,avatarUrl:b};u(T)||(p(T),n.push(T))}let c=0;for(let s of e.latestOpinionatedReviews?.nodes??[]){if(!s||s.state!=="CHANGES_REQUESTED"&&s.state!=="APPROVED"||u(s.author))continue;p(s.author);let l={id:s.author?.id??s.author?.login??`unknown-reviewer-${++c}`,name:s.author?.name,login:s.author?.login,avatarUrl:s.author?.avatarUrl};s.state==="CHANGES_REQUESTED"?o.push(l):t.push(l)}for(let s of e.latestReviews?.nodes??[])!s||s.state!=="COMMENTED"||!s.author||Tt(s.author,e.author)||ht(s.author)||u(s.author)||(p(s.author),r.push({id:s.author.id??s.author.login??`unknown-commenter-${++c}`,name:s.author.name,login:s.author.login,avatarUrl:s.author.avatarUrl}));return{changesRequested:o,approved:t,commented:r,pending:n}}var Me=require("@raycast/api");function w(e){return e?{icon:{source:e.avatarUrl??Me.Icon.Person,mask:Me.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:Me.Icon.Person,text:"Unknown"}}function Te(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let o=e;throw new Error(`Unknown merge method: ${o}`)}}}function me(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:P.Color.Purple},text:"Merged",color:P.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:P.Color.Red},text:"Closed",color:P.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:P.Color.SecondaryText},text:"Draft",color:P.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:P.Color.Orange},text:"In Merge Queue",color:P.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:P.Color.Green},text:"Open",color:P.Color.Green}}function we(e){return w(e.author)}function Bt(e){let o=e.comments.totalCount,t=e.reviews?.nodes?.reduce((n,a)=>n+(a?.bodyText===""?0:1),0)??0,r=e.reviewThreads.nodes?.map(n=>n?.comments.totalCount??0).reduce((n,a)=>n+a,0)??0;return o+t+r}function Oe(e){let o=ve(e);return o?{icon:P.Icon[o.icon],tooltip:`Checks: ${o.text}`}:null}function qt(e){switch(e){case"added":return{icon:{source:P.Icon.PlusCircle,tintColor:P.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:P.Icon.MinusCircle,tintColor:P.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:P.Icon.ArrowRight,tintColor:P.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:P.Icon.CopyClipboard,tintColor:P.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:P.Icon.Circle,tintColor:P.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:P.Icon.Pencil,tintColor:P.Color.Orange},tooltip:"Changed"};default:return{icon:{source:P.Icon.Pencil,tintColor:P.Color.Orange},tooltip:"Modified"}}}var Ze=400;function Lt(e){let o=e.split(`
`);return o.length<=Ze?{patch:e,remainingLines:0}:{patch:o.slice(0,Ze).join(`
`),remainingLines:o.length-Ze}}function Vt(e){let o=he(e);return o?{icon:{source:P.Icon[o.icon],tintColor:P.Color[o.color]},tooltip:o.tooltip}:null}var Nt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Ft="sort:updated-desc";function kt(e){return[...new Map(e.map(o=>[o.id,o])).values()]}function K(e,o,{suffix:t="s",withNumber:r=!1}={}){let n=`${o}${e!==1?t:""}`;return r?`${e} ${n}`:n}var jt=require("@raycast/utils");function ee(){let{github:e}=D(),{data:o}=(0,jt.useCachedPromise)(async()=>(await e.getViewer()).viewer);return o}var i=require("@raycast/api"),ye=require("@raycast/utils"),ce=require("react");function f(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var _=require("@raycast/api"),Be=require("@raycast/utils");var Q=require("react/jsx-runtime");function et({pullRequest:e,mutate:o}){let{github:t}=D(),{pop:r}=(0,_.useNavigation)(),{handleSubmit:n,itemProps:a}=(0,Be.useForm)({async onSubmit(I){try{await(0,_.showToast)({style:_.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:I.comment,event:I.event}),await o(),r(),await(0,_.showToast)({style:_.Toast.Style.Success,title:"Review added"})}catch(u){await(0,_.showToast)({style:_.Toast.Style.Failure,title:"Failed to add review",message:f(u)})}},validation:{comment:Be.FormValidation.Required}});return(0,Q.jsxs)(_.Form,{actions:(0,Q.jsx)(_.ActionPanel,{children:(0,Q.jsx)(_.Action.SubmitForm,{title:"Submit",icon:_.Icon.Plus,onSubmit:n})}),children:[(0,Q.jsx)(_.Form.TextArea,{...a.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,Q.jsxs)(_.Form.Dropdown,{...a.event,title:"Review Type",children:[(0,Q.jsx)(_.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,Q.jsx)(_.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,Q.jsx)(_.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var Xt=require("node:child_process"),ot=require("node:fs"),Jt=We(require("node:path")),Zt=require("node:util"),m=require("@raycast/api"),re=require("@raycast/utils");function zt(e,o){let t=e.trim(),r=/^[^@/\s]+@github\.com:(.+)$/i.exec(t),n,a;if(r)n="ssh",a=r[1];else{let u;try{u=new URL(t)}catch{return}if(u.hostname.toLowerCase()!=="github.com")return;if(u.protocol==="ssh:")n="ssh";else if(u.protocol==="https:")n="https";else return;a=u.pathname}return a.replace(/^\/+|\/+$/g,"").replace(/\.git$/i,"").toLowerCase()===o.toLowerCase()?n:void 0}var rt=require("node:child_process");var Ht=require("node:util"),V=require("@raycast/api"),qr=require("@raycast/utils");function tt(e){return[...e.userLogin?[`user:${e.userLogin}`]:[],...(e.orgLogins??[]).filter(t=>!!t).map(t=>`org:${t}`)].join(" ")}var Hn=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:V.Color.PrimaryText},shortcut:V.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:V.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:V.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:V.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:V.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:V.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:V.Color.PrimaryText}}];var Lr=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Vr=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],Nr=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Qn=Lr[0].value,$n=Vr[0].value,Wn=Nr[0].value;var Qt=["git","gh"],$t={git:"Git",gh:"GitHub CLI"};var Wt=(e,o,t)=>{let r=t?.gitFlags??[],n=t?.targetDir??"",a=["clone",...r,nt(e,o)];return n&&a.push(n),a},Kt=(e,o)=>{let t=o?.gitFlags??[],r=o?.targetDir??"",n=["repo","clone",e];return r&&n.push(r),t.length>0&&n.push("--",...t),n},at=(0,Ht.promisify)(rt.execFile),Fr=["/gh","\\gh","/gh.exe","\\gh.exe"],Re="\x1B",Gt="\x07",kr=new RegExp(`${Re}][^${Gt}${Re}]*(?:${Gt}|${Re}\\\\)`,"g"),jr=new RegExp(`${Re}\\[[0-9;?]*[A-Za-z]`,"g"),zr=new RegExp(`${Re}\\([0-9A-Za-z]`,"g");function Gr(e){let o=e.replace(kr,"").replace(jr,"").replace(zr,"");for(let t of o.split(/\r?\n/)){let r=t.trim();if(!(!r||/^(alias|builtin|function)\s/i.test(r))&&Fr.some(n=>r.endsWith(n)))return r}}async function Hr(){let e=process.env.SHELL;if(e)for(let o of["-l","-i"])try{let{stdout:t}=await at(e,[o,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),r=Gr(t.toString());if(r)return r}catch{}return"gh"}async function Yt(){let e=await Hr();try{await at(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await at(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var nt=(e,o)=>o==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;var Y=require("react/jsx-runtime");function qe(e){return{title:"Copy Error",onAction:()=>m.Clipboard.copy(e)}}function it({pullRequest:e}){let{repositoryCloneProtocol:o}=(0,m.getPreferenceValues)(),{itemProps:t,handleSubmit:r}=(0,re.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(n){let a=e.repository.name,I=e.repository.nameWithOwner,u=Jt.default.join(n.clonePath[0],a),p=(0,Zt.promisify)(Xt.execFile);try{await(0,m.showToast)({title:`Checking out PR #${e.number}`,style:m.Toast.Style.Animated});let c;if(n.checkoutTool==="gh"){let s=await Yt();if(!s.available){let l=s.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,re.showFailureToast)(l,{title:s.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:qe(l)});return}(0,ot.existsSync)(u)||(await(0,m.showToast)({title:`Cloning ${I}`,message:`to ${u}`,style:m.Toast.Style.Animated}),await p(s.executable,Kt(I,{targetDir:u}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:m.Toast.Style.Animated}),await p(s.executable,["pr","checkout",String(e.number),"--repo",I],{cwd:u}),c=`Checked out PR #${e.number} in ${a}`}else{(0,ot.existsSync)(u)||(await(0,m.showToast)({title:`Cloning ${I}`,message:`to ${u}`,style:m.Toast.Style.Animated}),await p("git",Wt(I,o,{targetDir:u}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:m.Toast.Style.Animated});let s=await p("git",["config","--get-all","remote.origin.url"],{cwd:u}).then(({stdout:C})=>C.split(`
`)[0].trim()).catch(()=>""),l=zt(s,I)==="ssh"?"ssh":o,x=nt(I,l);await p("git",["fetch",x,`refs/pull/${e.number}/head`],{cwd:u}),await p("git",["switch","--detach","FETCH_HEAD"],{cwd:u}),c=`Checked out PR #${e.number} (detached HEAD)`}await(0,m.open)(u),await(0,m.popToRoot)(),await(0,m.showHUD)(c)}catch(c){let s=c instanceof Error?c.message:String(c);if(s.includes("Repository not found")){await(0,re.showFailureToast)(c,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:qe(s)});return}if(s.includes("already exists")){await(0,re.showFailureToast)(c,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:qe(s)});return}await(0,re.showFailureToast)(c,{title:"Failed checking out pull request",primaryAction:qe(s)})}}});return(0,Y.jsxs)(m.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,Y.jsx)(m.ActionPanel,{children:(0,Y.jsx)(m.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:r})}),children:[(0,Y.jsx)(m.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,Y.jsx)(m.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Y.jsx)(m.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:Qt.map(n=>(0,Y.jsx)(m.Form.Dropdown.Item,{value:n,title:$t[n]},n))})]})}var O=require("@raycast/api"),ea=require("@raycast/utils"),Le=require("date-fns");var j=require("react/jsx-runtime");function st({pullRequest:e}){let{github:o}=D(),{data:t,isLoading:r,pagination:n}=(0,ea.useCachedPromise)(I=>async({cursor:u})=>{let c=(await o.pullRequestCommits({nodeId:I.id,numberOfItems:25,before:u})).node,s=c.commits.nodes?.filter(l=>l!=null)??[];return s.sort((l,x)=>{let C=l.commit.authoredDate,b=x.commit.authoredDate;return(0,Le.compareDesc)(new Date(C),new Date(b))}),{data:s,hasMore:c.commits.pageInfo.hasPreviousPage,cursor:c.commits.pageInfo.startCursor??void 0}},[e]),a=[...new Map((t??[]).map(I=>[I.commit.id,I])).values()];return(0,j.jsx)(O.List,{navigationTitle:`#${e.number} Commits`,isLoading:r,pagination:n,children:a.map(I=>{let u=I.commit,p=new Date(u.authoredDate),c=[{date:p,tooltip:(0,Le.format)(p,"EEEE d MMMM yyyy 'at' HH:mm")}];if(u.statusCheckRollup?.state){let l=Oe(u.statusCheckRollup.state);l&&c.unshift(l)}let s;if(u.author){let l={source:u.author.avatarUrl,mask:O.Image.Mask.Circle};s=u.author.name?{value:l,tooltip:u.author.name}:l}return(0,j.jsx)(O.List.Item,{title:u.message,subtitle:{value:u.abbreviatedOid,tooltip:u.oid},accessories:c,...s?{icon:s}:{},actions:(0,j.jsxs)(O.ActionPanel,{children:[(0,j.jsx)(O.Action.OpenInBrowser,{title:"Open Commit in Browser",url:u.url}),(0,j.jsx)(O.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:u.treeUrl}),(0,j.jsxs)(O.ActionPanel.Section,{children:[(0,j.jsx)(O.Action.CopyToClipboard,{content:u.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,j.jsx)(O.Action.CopyToClipboard,{content:u.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,j.jsx)(O.Action.CopyToClipboard,{content:u.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,j.jsx)(O.Action.CopyToClipboard,{content:u.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},u.id)})})}var aa=require("node:crypto"),v=require("@raycast/api"),Ve=require("@raycast/utils");var B=require("react/jsx-runtime"),ta=100,Qr=4;function ut({pullRequest:e}){let{octokit:o}=D(),{data:t,isLoading:r,pagination:n}=(0,Ve.useCachedPromise)((u,p,c)=>async({page:s})=>{let{data:l}=await o.pulls.listFiles({owner:u,repo:p,pull_number:c,per_page:ta,page:s+1});return{data:l,hasMore:l.length===ta}},[e.repository.owner.login,e.repository.name,e.number],{async onError(u){await(0,Ve.showFailureToast)(u,{title:"Failed loading changed files"})}}),a=t??[],I="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,B.jsxs)(v.List,{isLoading:r,isShowingDetail:r||a.length>0,pagination:n,navigationTitle:`#${e.number} Diff`,children:[(0,B.jsx)(v.List.Section,{title:K(a.length,"file",{withNumber:!0}),subtitle:I,children:a.map(u=>{let p=qt(u.status);return(0,B.jsx)(v.List.Item,{title:u.filename,icon:{value:p.icon,tooltip:p.tooltip},subtitle:u.previous_filename?{value:u.previous_filename,tooltip:`${u.previous_filename} \u2192 ${u.filename}`}:void 0,accessories:[{text:{value:`+${u.additions}`,color:v.Color.Green}},{text:{value:`\u2212${u.deletions}`,color:v.Color.Red}}],detail:(0,B.jsx)(v.List.Item.Detail,{markdown:$r(u)}),actions:(0,B.jsxs)(v.ActionPanel,{title:u.filename,children:[(0,B.jsx)(v.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${Kr(u.filename)}`}),(0,B.jsx)(v.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,B.jsxs)(v.ActionPanel.Section,{children:[(0,B.jsx)(v.Action.CopyToClipboard,{content:u.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),u.patch?(0,B.jsx)(v.Action.CopyToClipboard,{content:u.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},u.sha+u.filename)})}),(0,B.jsx)(v.List.EmptyView,{icon:v.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,B.jsx)(v.ActionPanel,{children:(0,B.jsx)(v.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function $r(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:o,remainingLines:t}=Lt(e.patch),r=Wr(o),n=`${r}diff
${o}
${r}`;return t===0?n:`${n}

_\u2026 truncated, ${K(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function Wr(e){let o=0;for(let[t]of e.matchAll(/`+/g))o=Math.max(o,t.length);return"`".repeat(Math.max(Qr,o+1))}function Kr(e){return(0,aa.createHash)("sha256").update(e).digest("hex")}var q=require("@raycast/api"),$=require("react/jsx-runtime"),na=({sortQuery:e,setSortQuery:o,data:t})=>o?(0,$.jsxs)(q.ActionPanel.Submenu,{title:"Sort by",icon:q.Icon.ArrowUp,shortcut:q.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,$.jsx)(ra,{title:r,value:n,sortQuery:e??"",setSortQuery:o},n||"relevance")),t.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,$.jsx)(q.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,$.jsx)(ra,{title:r,value:n,sortQuery:e??"",setSortQuery:o},n))})]}):(0,$.jsx)($.Fragment,{}),ra=({title:e,value:o,sortQuery:t,setSortQuery:r})=>(0,$.jsx)(q.Action,{title:e,icon:t===o?{source:q.Icon.CheckCircle,tintColor:q.Color.Green}:q.Icon.Circle,onAction:()=>r(o)});var S=require("react/jsx-runtime");function Ae({pullRequest:e,viewer:o,mutateList:t,mutateDetail:r,children:n,sortQuery:a,setSortQuery:I}){let{github:u}=D();async function p(){t&&await t(),r&&await r()}async function c(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await u.reopenPullRequest({nodeId:e.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed reopening pull request",message:f(E)})}}async function s(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await u.markPullRequestReadyForReview({nodeId:e.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:f(E)})}}async function l(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await u.closePullRequest({nodeId:e.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing pull request",message:f(E)})}}async function x(E){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await u.mergePullRequest({nodeId:e.id,method:E}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(L){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed merging pull request",message:f(L)})}}async function C(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await u.addPullRequestToMergeQueue({nodeId:e.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:f(E)})}}async function b(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await u.removePullRequestFromMergeQueue({nodeId:e.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:f(E)})}}async function T(E){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await u.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:E}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(L){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed enabling auto-merge",message:f(L)})}}async function ie(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await u.disablePullRequestAutoMerge({nodeId:e.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(E){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed disabling auto-merge",message:f(E)})}}async function te(E){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Assigning to me"});let L=e.assignees.nodes?.filter(k=>!!k).map(k=>k?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...L,E]}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Assigned to me"})}catch(L){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed assigning to me",message:f(L)})}}async function ae(E){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Un-assigning from me"});let L=e.assignees.nodes?.filter(k=>!!k).map(k=>k?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:L?.filter(k=>k!==E)}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Un-assigned from me"})}catch(L){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed un-assigning from me",message:f(L)})}}let F=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",G=!e.closed&&!e.merged,ke=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===o?.login:!1,je=G&&e.isDraft&&ke,se=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),Se=G&&e.repository.autoMergeAllowed,fe=F||Se,ze=w(o),De=e.assignees.nodes?.some(E=>E?.isViewer),{isOpenInBrowser:Ge}=(0,i.getPreferenceValues)(),_e=(0,S.jsx)(i.Action.OpenInBrowser,{url:e.permalink}),[xe,He]=Ge?[_e,n]:[n,_e];return(0,S.jsxs)(i.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[xe,He,(0,S.jsx)(i.Action.Push,{icon:i.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,S.jsx)(et,{pullRequest:e,mutate:p})}),(0,S.jsx)(i.Action.Push,{icon:{source:"commit.svg",tintColor:i.Color.PrimaryText},title:"See Commits",shortcut:i.Keyboard.Shortcut.Common.Copy,target:(0,S.jsx)(st,{pullRequest:e})}),(0,S.jsx)(i.Action.Push,{icon:i.Icon.CodeBlock,title:"View Diff",shortcut:i.Keyboard.Shortcut.Common.RemoveAll,target:(0,S.jsx)(ut,{pullRequest:e})}),(0,S.jsx)(i.Action.Push,{icon:i.Icon.Download,title:"Checkout Pull Request",shortcut:i.Keyboard.Shortcut.Common.OpenWith,target:(0,S.jsx)(it,{pullRequest:e})}),fe&&(0,S.jsxs)(i.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,S.jsx)(S.Fragment,{children:e.isInMergeQueue?(0,S.jsx)(i.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>b()}):F?(0,S.jsx)(i.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>C()}):null}):F?(0,S.jsxs)(S.Fragment,{children:[e.repository.mergeCommitAllowed?(0,S.jsx)(i.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>x("MERGE")}):null,e.repository.squashMergeAllowed?(0,S.jsx)(i.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>x("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,S.jsx)(i.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>x("REBASE")}):null]}):null,Se&&!e.autoMergeRequest&&se.length===1&&(0,S.jsx)(i.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>T(se[0])}),Se&&!e.autoMergeRequest&&se.length>1&&(0,S.jsx)(i.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},children:se.map(E=>(0,S.jsx)(i.Action,{title:Te(E),onAction:()=>T(E)},E))}),G&&e.autoMergeRequest&&(0,S.jsx)(i.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>ie()})]}),(0,S.jsxs)(i.ActionPanel.Section,{children:[(0,S.jsx)(Yr,{pullRequest:e,mutate:p}),o?(0,S.jsx)(i.Action,{title:De?"Unassign from Me":"Assign to Me",icon:ze.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>De?ae(o.id):te(o.id)}):null,(0,S.jsx)(Xr,{pullRequest:e,mutate:p}),(0,S.jsx)(Jr,{pullRequest:e,mutate:p}),(0,S.jsx)(Zr,{pullRequest:e,mutate:p}),(0,S.jsx)(en,{pullRequest:e,mutate:p})]}),(0,S.jsxs)(i.ActionPanel.Section,{children:[je?(0,S.jsx)(i.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>s()}):null,e.closed&&!e.merged?(0,S.jsx)(i.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},onAction:()=>c()}):null,e.closed?null:(0,S.jsx)(i.Action,{title:"Close Pull Request",style:i.Action.Style.Destructive,icon:i.Icon.XMarkCircle,onAction:()=>l()})]}),(0,S.jsxs)(i.ActionPanel.Section,{children:[(0,S.jsx)(i.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,S.jsx)(i.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,S.jsx)(i.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,S.jsx)(i.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,S.jsx)(i.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,S.jsxs)(i.ActionPanel.Section,{children:[(0,S.jsx)(na,{data:Nt,sortQuery:a,setSortQuery:I}),(0,S.jsx)(i.Action,{icon:i.Icon.ArrowClockwise,title:"Refresh",onAction:p,shortcut:i.Keyboard.Shortcut.Common.Refresh})]})]})}function Yr({pullRequest:e,mutate:o}){let{github:t}=D(),[r,n]=(0,ce.useState)(!1),[a,I]=(0,ce.useState)(""),{data:u,isLoading:p}=(0,ye.useCachedPromise)(async(s,l)=>t.repositoryCollaboratorsForPullRequests({owner:s.repository.owner.login,name:s.repository.name,pullRequestNumber:s.number,searchQuery:l}),[e,a],{execute:r});async function c({id:s,text:l}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Requesting review",message:l}),await t.requestReview({pullRequestId:e.id,collaboratorId:s}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Requested review",message:l})}catch(x){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed requesting review",message:f(x)})}}return(0,S.jsx)(i.ActionPanel.Submenu,{title:"Request Review",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>n(!0),onSearchTextChange:I,isLoading:p,children:u?.repository?.collaborators?.nodes?.filter(s=>!s?.isViewer).map(s=>{if(!s)return null;let l=w(s);return(0,S.jsx)(i.Action,{title:l.text,icon:l.icon,onAction:()=>c({id:s.id,text:l.text})},s.id)})})}function Xr({pullRequest:e,mutate:o}){let{github:t}=D(),[r,n]=(0,ce.useState)(!1),{data:a,isLoading:I}=(0,ye.useCachedPromise)(async p=>t.repositoryCollaboratorsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number}),[e],{execute:r});async function u({id:p,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding assignee",message:c});let s=a?.repository?.pullRequest?.assignees.nodes?.filter(l=>!!l).map(l=>l?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...s,p]}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added assignee",message:c})}catch(s){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding assignee",message:f(s)})}}return(0,S.jsx)(i.ActionPanel.Submenu,{title:"Add Assignee",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:I?(0,S.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(p=>{if(!p)return null;let c=w(p);return(0,S.jsx)(i.Action,{title:c.text,icon:c.icon,onAction:()=>u({id:p.id,text:c.text})},p.id)})})}function Jr({pullRequest:e,mutate:o}){let{github:t}=D(),[r,n]=(0,ce.useState)(!1),{data:a,isLoading:I}=(0,ye.useCachedPromise)(async p=>t.repositoryProjectsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number}),[e],{execute:r});async function u({id:p,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:p}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added to project",message:c})}catch(s){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding to project",message:f(s)})}}return(0,S.jsx)(i.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:I?(0,S.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(p=>p?(0,S.jsx)(i.Action,{title:p.title,onAction:()=>u({id:p.id,text:p.title})},p.id):null)})}function Zr({pullRequest:e,mutate:o}){let{github:t}=D(),[r,n]=(0,ce.useState)(!1),{data:a,isLoading:I}=(0,ye.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:r});async function u(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing milestone",message:f(c)})}}async function p({id:c,text:s}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Setting milestone",message:s}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:c}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Milestone set",message:s})}catch(l){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed setting milestone",message:f(l)})}}return(0,S.jsx)(i.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:I?(0,S.jsx)(i.Action,{title:"Loading\u2026"}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(i.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,S.jsx)(i.Action,{title:c.title,onAction:()=>p({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}function en({pullRequest:e}){let{github:o}=D(),{data:t,isLoading:r}=(0,ye.useCachedPromise)(async n=>{let u=(await o.commentsForPullRequest({owner:n.repository.owner.login,name:n.repository.name,number:n.number}))?.repository?.pullRequest?.comments.nodes?.filter(s=>s?.author?.login==="vercel");return u?.length?u.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,S.jsx)(S.Fragment,{children:r?(0,S.jsx)(i.Action,{title:"Loading\u2026"}):t&&(0,S.jsx)(i.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:i.Color.PrimaryText}})})}var R=require("react/jsx-runtime");function Pe({initialPullRequest:e,mutateList:o,isRoot:t=!1}){let{github:r}=D(),n=ee(),{data:a,isLoading:I,mutate:u}=(0,oa.useCachedPromise)(async b=>(await r.pullRequestDetails({nodeId:b})).node,[e.id],{initialData:e}),p=`# ${a.title}`;a?.body&&(p+=`

${a.body}`);let c=me(a),s=he(a),l=ve(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),x=we(a),C=wt(a);return(0,R.jsx)(M.Detail,{isLoading:I,markdown:p,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,R.jsxs)(M.Detail.Metadata,{children:[(0,R.jsx)(M.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,R.jsxs)(M.Detail.Metadata.TagList,{title:"Status",children:[(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...c}),a.autoMergeRequest&&(0,R.jsx)(M.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:M.Color.Yellow})]}),s?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Review",text:s.text,icon:{source:M.Icon[s.icon],tintColor:M.Color[s.color]}}):null,l?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Checks",text:l.text,icon:M.Icon[l.icon]}):null,(0,R.jsx)(M.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Created",text:(0,ia.format)(new Date(a.createdAt),"dd MMM")}):null,(0,R.jsx)(M.Detail.Metadata.Label,{title:"Author",...x}),C.changesRequested.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Changes Requested",children:C.changesRequested.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...w(b),color:M.Color.Red},b.id))}):null,C.approved.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Approved",children:C.approved.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...w(b),color:M.Color.Green},b.id))}):null,C.commented.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Commented",children:C.commented.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...w(b),color:M.Color.Blue},b.id))}):null,C.pending.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Pending Review",children:C.pending.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...w(b),color:M.Color.Yellow},b.id))}):null,a.assignees&&a.assignees.totalCount>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:K(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(b=>{if(!b)return null;let T=w(b);return(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...T},b.id)})}):null,a.labels&&a.labels.totalCount>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:K(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(b=>b?(0,R.jsx)(M.Detail.Metadata.TagList.Item,{text:b.name,color:b.color},b.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:K(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(b=>b?(0,R.jsx)(M.Detail.Metadata.TagList.Item,{text:b.title},b.id):null)}):null,a.milestone?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,R.jsx)(Ae,{pullRequest:a,viewer:n,mutateList:o,mutateDetail:u})})}var sa=require("@raycast/utils");var Ne=(0,sa.withAccessToken)(xt);var ua=require("@raycast/utils");function pa(){let{github:e}=D(),r=["user:@me",...ee()?.organizations?.nodes?.flatMap(n=>n?.login?[`org:${n.login}`]:[])??[]].join(" ");return(0,ua.useCachedPromise)(async n=>{let I=(await Promise.allSettled(n.split(" ").map(u=>e.searchRepositories({query:`${u} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(u=>u.status==="fulfilled"?u.value.search.nodes:[]);return[...new Map(I.map(u=>[u.id,u])).values()].sort((u,p)=>new Date(p.updatedAt).getTime()-new Date(u.updatedAt).getTime())},[r])}var A=require("react/jsx-runtime"),pt=e=>e?e.reduce((o,t)=>(t?.id&&t?.name&&o.push({id:t.id,name:t.name}),o),[]):[],la=(e,o,t)=>{if(!t||e.some(a=>a.name===t))return e;let n=o.find(a=>a.name===t);return n?[...e,n]:[...e,{id:`virtual-${t}`,name:t}]};function lt({draftValues:e}){let{push:o}=(0,g.useNavigation)(),{data:t}=pa(),{github:r}=D(),[n,a]=(0,ne.useState)(""),[I,u]=(0,ne.useState)(""),{handleSubmit:p,itemProps:c,values:s,setValue:l,reset:x,focus:C}=(0,z.useForm)({async onSubmit(d){let U=await(0,g.showToast)({style:g.Toast.Style.Animated,title:"Creating pull request"});try{let ue=(await r.createPullRequest({repositoryId:d.repository,from:d.from,into:d.into,title:d.title,body:d.description,isDraft:d.draft}))?.createPullRequest?.pullRequest?.id;if(ue){let da=await r.initPullRequest({pullRequestId:ue,reviewersIds:d.reviewers,assigneeIds:d.assignees,labelsIds:d.labels,milestoneId:d.milestone||null});await Promise.all(d.projects.map($e=>r.addPullRequestToProject({pullRequestId:ue,projectId:$e})));let Qe=da?.updatePullRequest?.pullRequest;if(U.style=g.Toast.Style.Success,U.title="Created pull request",d.autoMerge)try{await r.enablePullRequestAutoMerge({nodeId:ue,mergeMethod:d.autoMergeMethod||te[0]})}catch($e){U.style=g.Toast.Style.Success,U.title="Created pull request, but auto-merge failed",U.message=f($e)}Qe&&(U.primaryAction={title:"Open Pull Request",shortcut:g.Keyboard.Shortcut.Common.OpenWith,onAction:()=>o((0,A.jsx)(Pe,{initialPullRequest:Qe}))},U.secondaryAction={title:"Copy URL",shortcut:g.Keyboard.Shortcut.Common.Copy,onAction:()=>g.Clipboard.copy(Qe.permalink)})}x({title:"",from:"",into:"",draft:!1,autoMerge:!1,autoMergeMethod:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:""}),C("repository")}catch(J){U.style=g.Toast.Style.Failure,U.title="Failed creating pull request",U.message=f(J)}},initialValues:{repository:e?.repository??"",from:e?.from??"",into:e?.into??"",draft:e?.draft??!1,autoMerge:e?.autoMerge??!1,autoMergeMethod:e?.autoMergeMethod??"",title:e?.title??"",description:e?.description??"",reviewers:e?.reviewers??[],assignees:e?.assignees??[],labels:e?.labels??[],projects:e?.projects??[],milestone:e?.milestone??""},validation:{repository:z.FormValidation.Required,from:z.FormValidation.Required,into:z.FormValidation.Required,title:z.FormValidation.Required}}),{data:b,isLoading:T}=(0,z.useCachedPromise)(d=>{let U=t?.find(J=>J.id===d);return U?r.dataForRepository({owner:U.owner.login,name:U.name}):Promise.resolve(null)},[s.repository],{execute:!!s.repository}),ie=b?.repository?.autoMergeAllowed??!1,te=[b?.repository?.mergeCommitAllowed&&"MERGE",b?.repository?.squashMergeAllowed&&"SQUASH",b?.repository?.rebaseMergeAllowed&&"REBASE"].filter(Boolean),ae=b?.repository?.defaultBranchRef,F=ae?.name??"",G=b?.repository?.collaborators?.nodes,ke=G?.filter(d=>!d?.isViewer),je=b?.repository?.labels?.nodes,se=b?.repository?.projectsV2?.nodes,Se=b?.repository?.milestones?.nodes,fe=(d,U)=>{let J=t?.find(ue=>ue.id===d);return J?r.searchRepositoryBranches({owner:J.owner.login,name:J.name,query:U.trim()}):Promise.resolve(null)},{data:ze,isLoading:De}=(0,z.useCachedPromise)(fe,[s.repository,n],{execute:!!s.repository&&n.trim().length>0}),{data:Ge,isLoading:_e}=(0,z.useCachedPromise)(fe,[s.repository,I],{execute:!!s.repository&&I.trim().length>0}),xe=pt(b?.repository?.refs?.nodes),He=pt(ze?.repository?.refs?.nodes??b?.repository?.refs?.nodes),E=la(He,xe,s.from),L=pt(Ge?.repository?.refs?.nodes??b?.repository?.refs?.nodes),k=la(L.filter(d=>d.name!==s.from),xe,s.into);return(0,ne.useEffect)(()=>{let d=b?.repository?.pullRequestTemplates?.[0];d&&d.body&&!s.description&&l("description",d.body),ae&&l("into",ae.name)},[b]),(0,ne.useEffect)(()=>{s.from&&s.into&&s.from===s.into&&(F&&F!==s.from?l("into",F):l("into",""))},[s.from,s.into,F]),(0,ne.useEffect)(()=>{l("from",""),l("into",""),l("description",""),l("reviewers",[]),l("assignees",[]),l("labels",[]),l("projects",[]),l("milestone","")},[s.repository]),(0,A.jsxs)(g.Form,{actions:(0,A.jsx)(g.ActionPanel,{children:(0,A.jsx)(g.Action.SubmitForm,{onSubmit:p,title:"Create Pull Request"})}),enableDrafts:!0,isLoading:T,children:[(0,A.jsx)(g.Form.Dropdown,{...c.repository,title:"Repository",storeValue:!0,children:t?.map(d=>(0,A.jsx)(g.Form.Dropdown.Item,{title:d.nameWithOwner,value:d.id,icon:{source:d.owner.avatarUrl,mask:g.Image.Mask.Circle}},d.id))}),(0,A.jsx)(g.Form.Dropdown,{...c.from,title:"From",isLoading:De,throttle:!0,onSearchTextChange:a,children:E?E.map(d=>d?(0,A.jsx)(g.Form.Dropdown.Item,{title:d.name,value:d.name},d?.id):null):null}),(0,A.jsx)(g.Form.Dropdown,{...c.into,title:"Into",storeValue:!0,isLoading:_e,throttle:!0,onSearchTextChange:u,children:k?k.map(d=>d?(0,A.jsx)(g.Form.Dropdown.Item,{title:d.name,value:d.name},d?.id):null):null}),(0,A.jsx)(g.Form.Checkbox,{...c.draft,label:"As draft"}),ie&&(0,A.jsx)(g.Form.Checkbox,{...c.autoMerge,label:"Enable auto-merge"}),ie&&s.autoMerge&&te.length>1&&(0,A.jsx)(g.Form.Dropdown,{...c.autoMergeMethod,title:"Auto-merge Method",children:te.map(d=>(0,A.jsx)(g.Form.Dropdown.Item,{title:Te(d),value:d},d))}),(0,A.jsx)(g.Form.Separator,{}),(0,A.jsx)(g.Form.TextField,{...c.title,title:"Title",placeholder:"Pull request title"}),(0,A.jsx)(g.Form.TextArea,{...c.description,placeholder:"Pull request description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,A.jsx)(g.Form.TagPicker,{...c.reviewers,title:"Reviewers",children:ke?.map(d=>{if(!d)return null;let U=w(d);return(0,A.jsx)(g.Form.TagPicker.Item,{icon:U.icon,title:U.text,value:d.id},d.id)})}),(0,A.jsx)(g.Form.TagPicker,{...c.assignees,title:"Assignees",children:G?.map(d=>{if(!d)return null;let U=w(d);return(0,A.jsx)(g.Form.TagPicker.Item,{icon:U.icon,title:U.text,value:d.id},d.id)})}),(0,A.jsx)(g.Form.TagPicker,{...c.labels,title:"Labels",children:je?.map(d=>d?(0,A.jsx)(g.Form.TagPicker.Item,{title:d.name,value:d.id,icon:{source:g.Icon.Dot,tintColor:d.color}},d.id):null)}),(0,A.jsx)(g.Form.TagPicker,{...c.projects,title:"Projects",children:se?.map(d=>d?(0,A.jsx)(g.Form.TagPicker.Item,{title:d.title,value:d.id},d.id):null)}),(0,A.jsxs)(g.Form.Dropdown,{...c.milestone,title:"Milestone",children:[(0,A.jsx)(g.Form.Dropdown.Item,{value:"",title:"None"}),Se?.map(d=>d?(0,A.jsx)(g.Form.Dropdown.Item,{title:d.title,value:d.id},d.id):null)]})]})}var ei=Ne(lt);var de=require("react/jsx-runtime");function ct({error:e}){return e?(0,de.jsx)(X.List.EmptyView,{icon:X.Icon.Warning,title:"Failed to Load Pull Requests",description:f(e)}):(0,de.jsx)(X.List.EmptyView,{title:"No pull requests found",actions:(0,de.jsx)(X.ActionPanel,{children:(0,de.jsx)(X.Action.Push,{title:"Create Pull Request",target:(0,de.jsx)(lt,{})})})})}var N=require("@raycast/api"),yt=require("date-fns"),ca=require("react");var Ee=require("react/jsx-runtime");function dt({pullRequest:e,viewer:o,mutateList:t,sortQuery:r,setSortQuery:n,showAuthor:a=!1}){let I=new Date(e.updatedAt),u=(0,ca.useMemo)(()=>Bt(e),[e]),p=a?we(e):null,c=me(e),s=Vt(e),l=[{text:(0,yt.format)(I,"MMM dd"),tooltip:`Updated: ${(0,yt.format)(I,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(l.unshift({text:{value:`${u}`,color:u>0?N.Color.PrimaryText:N.Color.SecondaryText},icon:N.Icon.Bubble}),l.unshift(s??{icon:{source:N.Icon.Circle,tintColor:N.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&l.unshift({tag:{value:"Auto-merge",color:N.Color.Yellow}}),e.commits.nodes){let C=e.commits.nodes[0]?.commit.statusCheckRollup?.state,b=C?Oe(C):null;b&&l.unshift(b)}p&&l.splice(l.length-1,0,{icon:p.icon,tooltip:`Author: ${p.text}`});let x=[`${e.number}`];return e.author?.login&&x.push(e.author.login),(0,Ee.jsx)(N.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:c.icon,tooltip:`Status: ${c.text}`},keywords:x,accessories:l,actions:(0,Ee.jsx)(Ae,{pullRequest:e,viewer:o,mutateList:t,sortQuery:r,setSortQuery:n,children:(0,Ee.jsx)(N.Action.Push,{title:"Show Details",icon:N.Icon.Sidebar,target:(0,Ee.jsx)(Pe,{initialPullRequest:e,viewer:o,mutateList:t})})})},e.id)}var h=require("@raycast/api");var W=require("react/jsx-runtime");function St(e){let o=ee(),t=o?.organizations?.nodes?.filter(a=>a!=null)??[],r=t.map(a=>a.login),n=t.length>1;return(0,W.jsxs)(h.List.Dropdown,{tooltip:"Filter Repositories",onChange:e.onFilterChange,storeValue:!0,children:[(0,W.jsxs)(h.List.Dropdown.Section,{children:[(0,W.jsx)(h.List.Dropdown.Item,{title:"All Repositories",icon:h.Icon.List,value:""}),o&&t.length>0?(0,W.jsx)(h.List.Dropdown.Item,{title:"My Repositories",icon:h.Icon.Person,value:tt({userLogin:o.login,orgLogins:r})}):null,n?(0,W.jsx)(h.List.Dropdown.Item,{title:"My Organizations",icon:h.Icon.Building,value:tt({orgLogins:r})}):null]}),(0,W.jsxs)(h.List.Dropdown.Section,{children:[o?(0,W.jsx)(h.List.Dropdown.Item,{icon:{source:o.avatarUrl??h.Icon.PersonCircle,mask:h.Image.Mask.Circle},title:o.login,value:`user:${o.login}`}):null,t.map(a=>(0,W.jsx)(h.List.Dropdown.Item,{icon:{source:a.avatarUrl??h.Icon.PersonCircle,mask:h.Image.Mask.Circle},title:a.login,value:`org:${a.login}`},a.login))]})]})}var oe=require("react/jsx-runtime");function tn(){let{github:e}=D(),o=ee(),{defaultSearchTerms:t}=(0,Ce.getPreferenceValues)(),[r,n]=(0,bt.useState)((0,ya.trim)(t)+" "),[a,I]=(0,Fe.useCachedState)("sort-query",Ft,{cacheNamespace:"github-search-pr"}),[u,p]=(0,bt.useState)(null),{data:c,isLoading:s,error:l,mutate:x,pagination:C}=(0,Fe.useCachedPromise)((T,ie,te)=>async({cursor:ae})=>{let F=await e.searchPullRequests({numberOfItems:Ut(),query:`is:pr archived:false ${te} ${ie} ${T}`,after:ae});return{data:F.search.edges?.map(G=>G?.node).filter(G=>G!=null)??[],hasMore:F.search.pageInfo.hasNextPage,cursor:F.search.pageInfo.endCursor??void 0}},[r,u,a],{keepPreviousData:!0}),b=kt(c??[]);return(0,oe.jsxs)(Ce.List,{isLoading:s,searchBarPlaceholder:"Globally search pull requests across repositories",searchBarAccessory:(0,oe.jsx)(St,{onFilterChange:p}),searchText:r,onSearchTextChange:n,throttle:!0,pagination:C,children:[c?(0,oe.jsx)(Ce.List.Section,{title:r?"Search Results":"Created Recently",subtitle:K(b.length,"pull request",{withNumber:!0}),children:b.map(T=>(0,oe.jsx)(dt,{showAuthor:!0,pullRequest:T,viewer:o,mutateList:x,sortQuery:a,setSortQuery:I},T.id))}):null,(0,oe.jsx)(ct,{error:l})]})}var an=Ne(tn);
